# SEO / GEO — Phase 3 kit: profiles and award submissions

Prepared 2026-12-06. This is copy you paste into forms, site by site, plus the decisions to
make first. Nothing here has been submitted. Every profile and submission goes out under a
founder's account and name, so a founder does the clicking.

It builds on `docs/seo-phase-0-setup.md` §5 (the shared copy kit and why consistency matters).
Where the two overlap, **this file is newer**.

**Why bother:** AI answers and Google both lean on what *other* sites say about ascnd. Each
profile below is another place that says the same thing, in the same words, with a link
back. The award galleries add design-savvy visitors and some of the strongest links a
design studio can get.

---

## 0. Before you start

### 0.1 Decide these once, then use them everywhere

| Decision | Options | Notes |
|---|---|---|
| **Location** | (a) `Islamabad, Pakistan`, plus "remote, working with founders worldwide" in the description · (b) the country only, where the form allows it | The legal pages already name Pakistan and Islamabad courts (`lib/legal.ts`), so (a) is the consistent one. Whatever you pick, use it on every site. |
| **Which account owns each profile** | A founder's personal account, or a shared login on `contact@ascnd.design` | LinkedIn pages must be created from a personal profile; add the other founder as an admin straight after. For Clutch, DesignRush, Crunchbase and the galleries, prefer `contact@ascnd.design`, so access doesn't depend on one person. |
| **Clutch "hourly rate"** | Pick one of Clutch's brackets | ascnd never bills hourly, but Clutch requires the field. Choose the bracket that matches how you'd price an hour of senior work, not $5,995 divided by hours. Mention "no hourly billing" in the description. |

### 0.2 Assets to export (from Figma)

| Asset | Size | Used by |
|---|---|---|
| Square logo: the stacked double chevron, white on sky `#62abff` | PNG, 1024×1024 (covers every site's minimum) | All profiles. Also send it to me: it replaces the 180px icon in the site's structured data. |
| Wordmark `ascnd` on sky | PNG, ~1600×400 | Banners where allowed |
| LinkedIn cover | 1128×191 | LinkedIn page |
| X header | 1500×500 | X |
| Site screenshots | see §2.2 | Award galleries, Dribbble, Behance |

### 0.3 The facts every profile repeats

Copy these exactly. Don't reword them per site.

| Field | Value |
|---|---|
| Name | `ascnd` (always lowercase) |
| Website | `https://ascnd.design` (no `www`, no path, no tracking tags) |
| Email | `contact@ascnd.design` |
| Founded | 2026 |
| Founders | Mohed Abbas (co-founder, engineering) · Hamail Khan (co-founder, design) |
| Team size | 2 (forms with ranges: "2–10") |
| Pricing | subscription $5,995/month · fixed sprint from $10,995 |

**Tagline (50 characters)**
> your design and front-end team, without the hiring

**Short description (144 characters)**
> ascnd is a design and front-end subscription for startup founders. unlimited brand, web and product design, shipped as real code. pause anytime.

**Long description**
> ascnd is a design and front-end engineering subscription for startup founders who need a senior team but aren't ready to hire one.
>
> subscribe, add as many requests as you like, and get work back in a few business days: brand identity, websites and landing pages, product UI, pitch decks. every design can ship as real, hand-coded front-end (next.js + gsap), not just figma files. no hourly billing, no change requests.
>
> two ways to work with us:
> - subscription: $5,995/month. one request at a time, worked continuously. unlimited requests and revisions. pause or cancel anytime.
> - fixed sprint: from $10,995. a defined scope shipped in a set window, for launches and rebrands.
>
> the same two founders work on every request: mohed abbas (engineering) and hamail khan (design). remote, working with founders worldwide.
>
> https://ascnd.design

**Services (use the ones a form offers, in this order)**
brand identity · website design · landing pages · web development (next.js) · UI/UX and product design · pitch decks · design systems · framer and webflow

**What we don't do (if a form asks)**
print, packaging, merch, paid ads management, SEO campaigns, long-form copywriting.

If a price or service changes, update every profile. Out-of-date prices on other sites are
exactly what AI answers end up quoting.

---

## 1. Profiles, in order

Do them top to bottom. After each one, paste its URL into the table in §4 and send it to
me: each goes into the site's structured data (`ORG_PROFILES` in `lib/site.ts`).

### 1.1 LinkedIn company page

Create it from a founder's profile: **For Business → Create a Company Page → Company**.

| Field | Value |
|---|---|
| Name | `ascnd` |
| LinkedIn public URL | `linkedin.com/company/ascnd`, or `ascnd-design` if that's taken |
| Website | `https://ascnd.design` |
| Industry | Design Services |
| Organization size | 2–10 employees |
| Organization type | Privately held (or Self-employed / Sole proprietorship, if offered) |
| Tagline (max 120) | `design and front-end subscription for startups. brand, web and product design, shipped as real code.` (100) |
| Logo | the square PNG from §0.2 |

**About (overview, max 2,000):** the long description from §0.3.

**Specialties** (add one at a time): brand identity · website design · landing page design ·
front-end development · Next.js · UI/UX design · product design · pitch deck design ·
design subscription · design systems

**Location:** the wording from §0.1. **Founded:** 2026.

**Then, both founders:** add a current position, **co-founder at ascnd**, picking the page
from the dropdown so the logo links. Put `https://ascnd.design` in your profile's website
field. Add the other founder as a page admin.

### 1.2 Founders' own profiles (LinkedIn and X)

AI answers about a two-person studio lean heavily on the founders. Suggested headlines:

- **Mohed:** `co-founder, engineering @ ascnd · design and front-end subscription for startups · next.js, webgl, gsap`
- **Hamail:** `co-founder, design @ ascnd · brand, web and product design for startups`

Website or link field on both: `https://ascnd.design`.

### 1.3 X: `@ascnddd` (exists)

| Field | Value |
|---|---|
| Name | `ascnd` |
| Bio (max 160) | the short description from §0.3 (144) |
| Website | `https://ascnd.design` |
| Location | §0.1 wording, or `remote, worldwide` |
| Avatar / header | square logo / X header from §0.2 |

### 1.4 Clutch (`clutch.co/get-listed`)

Clutch is cited often in "best agency" answers and roundup articles. The free profile is enough.

| Field | Value |
|---|---|
| Company name | `ascnd` |
| Tagline | `design and front-end subscription for startups` |
| Website | `https://ascnd.design` |
| Minimum project size | **$5,000+** (the bracket below $5,995; one month is the smallest engagement) |
| Average hourly rate | your bracket from §0.1 |
| Employees | 2–9 (or the nearest bracket) |
| Year founded | 2026 |
| Location | §0.1 |
| Overview | the long description from §0.3 |

**Service lines** (Clutch allows 2–6, none above 70%; these are a starting point, so
adjust them to how your time is actually split):

| Service line | Focus |
|---|---|
| Web Design | 35% |
| UX/UI Design | 20% |
| Branding | 20% |
| Web Development | 15% |
| Graphic Design (pitch decks) | 10% |

**Industries:** Information technology / software (SaaS), and others you've genuinely worked in.

**Reviews:** Clutch verifies each review with the client directly. Invite only clients who
would genuinely review work done under ascnd. Never write or edit a review for a client,
and given how the current testimonials came about, don't route those quotes through Clutch
as ascnd projects unless the client confirms that framing.

### 1.5 DesignRush (`designrush.com`, free listing)

| Field | Value |
|---|---|
| Agency name | `ascnd` |
| Website | `https://ascnd.design` |
| Short description | the short description from §0.3 |
| Description | the long description from §0.3 |
| Services | Web Design, UX/UI Design, Branding, Web Development, Presentation Design (pitch decks) |
| Min. budget / pricing | $5,000+ · "subscription $5,995/month, sprints from $10,995" |
| Team size, founded, location | §0.3 and §0.1 |

Ignore the paid "featured" upgrades: the free listing gives the link and the mention.

### 1.6 Dribbble (team or studio account)

| Field | Value |
|---|---|
| Name | `ascnd` |
| Bio | the short description from §0.3 |
| Website | `https://ascnd.design` |
| Skills | Brand identity, Web design, Landing page, UI/UX, Product design, Pitch deck, Webflow, Framer |

**First shots** (3–4): the site itself is the strongest piece you can post. Use the
screenshots from §2.2 (hero, the pricing timeline, the footer wordmark, a mobile composite).
Each shot gets one plain sentence and the link:
> the ascnd site, designed and built in-house: a volumetric webgl sky, a liquid-glass intro and four lighting moods, hand-coded in next.js. https://ascnd.design

Add client work only where the client agrees to be shown. The hero collage already shows
seven projects; check each one is cleared before posting it here.

### 1.7 Behance

Same bio, website and first project as Dribbble. Behance favours one longer case-study style
post over single shots, so post the site as **one project**: 6–10 images from §2.2, with the
award description from §2.1 as the project text. Tools used: Figma, Next.js, Three.js, GSAP.

### 1.8 Crunchbase (organization profile)

| Field | Value |
|---|---|
| Organization name | `ascnd` |
| Website | `https://ascnd.design` |
| Short description | the short description from §0.3 |
| Full description | the long description from §0.3 |
| Industries | Web Design · Graphic Design · Web Development · Software / SaaS (services) |
| Founded date | 2026 |
| Founders | add both as people, each linked to their LinkedIn |
| Number of employees | 1–10 |
| Operating status | Active |
| Company type | For profit |
| Headquarters | §0.1 |
| Contact email | `contact@ascnd.design` |
| Social links | LinkedIn page, X |

Crunchbase moderates new profiles, so expect a few days before it's public.

### 1.9 Product Hunt: maker profiles only, for now

Both founders create a maker profile with the headlines from §1.2. **Don't launch yet**: a
launch needs its own plan (gallery, first comment, timing, people to tell). That's a
separate piece of work.

### 1.10 Leave for later

G2, Upwork, Fiverr and general business directories. Low-quality directories add nothing,
and spammy ones can hurt.

---

## 2. Award and gallery submissions

The site was built for this audience. Submit when it's in a state you're proud of. The
same project can't usually be resubmitted to the same award, so don't submit a version
you're about to change.

| Order | Site | Cost (check on the form) | How it works |
|---|---|---|---|
| 1 | **Awwwards** (`awwwards.com/submit`) | about 65 per site, non-refundable | Jury scores design, usability, creativity and content. Honorable Mention, then Site of the Day; SOTD has the most reach. |
| 2 | **CSS Design Awards** (`cssdesignawards.com`) | about $50 per site | Jury; Special Kudos, Website of the Day, then Site of the Month/Year. |
| 3 | **Godly** (`godly.website`) | free | Curated. Submitting doesn't guarantee a feature, and they don't reply to rejections. |
| 4 | **Land-book** (`land-book.com`) | free | Read their submission guidelines first; curated. |
| 5 | **Lapa Ninja** (`lapa.ninja`) | free | Landing-page gallery; curated. |

Fees and rules change: confirm them on each form before paying. Awwwards and CSSDA are the
two that carry weight; Godly is the one designers browse most.

### 2.1 The submission copy

**Title:** `ascnd`

**One-liner (108 characters)**
> a design and front-end subscription for startups, with a hand-built webgl sky that the whole site floats in.

**Description (for "about the project" fields)**
> ascnd is a design and front-end subscription for startup founders. the site had one job: prove the claim on the label, that we design and ship real code, by being the proof.
>
> the whole site lives in one sky. a single volumetric cloud layer, built with three.js and react three fiber, sits behind every page and drifts with the scroll, rendering only when something changes. the welcome intro forms the ascnd wordmark in liquid glass, then docks it into the hero. the sky has four lighting moods (day, sunrise, sunset and night), and the cliff cut-outs are relit to match each one.
>
> everything scroll-driven runs off one loop: lenis smooth scroll handing its frames to gsap, with scrolltrigger driving the reveals, the pinned pricing timeline and the footer wordmark. heavy effects idle to zero when nothing moves, step down on slower devices, and fall back to baked cloud sprites on phones, so the site stays smooth on a mid-range laptop and fast on mobile.
>
> designed in figma, hand-coded in next.js. no templates, no page builders.

Trim it to the form's limit from the bottom up; the first paragraph matters most.

**Technologies / tags:** Next.js, React, Three.js, React Three Fiber, WebGL, GSAP,
ScrollTrigger, Lenis, Tailwind CSS, Vercel, Figma

**Categories / styles** (pick what the form offers): Design agencies · Business & corporate ·
Animation · 3D · Clean · Colorful · Storytelling · Interaction design · Scrolling

**Credits**

| Role | Name |
|---|---|
| Design, art direction | Hamail Khan |
| Development, WebGL, motion | Mohed Abbas |
| Agency / studio | ascnd |

Check before submitting: if anyone else made something on the site (3D models, illustrations,
photography, copy), credit them too. Awards juries do look.

**Country:** §0.1. **URL:** `https://ascnd.design`.

### 2.2 Screenshots and media

Use whatever sizes each form asks for. If none is stated, export landscape images at least
1600px wide. Capture them at the end of the intro animation, in daylight mode, unless a shot
is about the other modes.

| # | Shot | Notes |
|---|---|---|
| 1 | Hero at rest (wordmark docked, clouds, cliffs, the shot collage) | The thumbnail on most galleries. |
| 2 | The liquid-glass intro mid-animation | Best as a short video if the form takes one. |
| 3 | Same hero in sunrise, sunset and night | A 2×2 grid works well. |
| 4 | Pricing timeline ("your first month, plotted") | |
| 5 | Comparison or FAQ section | Shows the glass UI. |
| 6 | Footer wordmark between the cliffs | |
| 7 | Mobile: three phone screens side by side | |
| 8 | 20–30 second screen recording of a scroll through the homepage | Awwwards and CSSDA both show video. |

I can capture 1, 3–7 in the built-in browser at exact sizes when you're ready. The intro and
the scroll recording are better recorded on your own machine at 60fps.

---

## 3. Checklist

- [ ] §0.1 location decided
- [ ] §0.1 account owner decided for each site
- [ ] §0.2 square logo exported (and sent to me for the site)
- [ ] LinkedIn company page, both founders linked as co-founders
- [ ] Founders' LinkedIn and X headlines updated
- [ ] X bio, avatar and header updated
- [ ] Clutch
- [ ] DesignRush
- [ ] Dribbble (3–4 shots)
- [ ] Behance (one project)
- [ ] Crunchbase
- [ ] Product Hunt maker profiles (no launch)
- [ ] Screenshots and scroll video captured
- [ ] Awwwards submitted
- [ ] CSS Design Awards submitted
- [ ] Godly, Land-book, Lapa Ninja submitted

---

## 4. Send these back

Each profile URL goes into the site's structured data, so search engines and AI models
connect the profiles to ascnd.design as one company.

| Item | URL / value |
|---|---|
| Location wording | |
| Square logo PNG | |
| LinkedIn company page | |
| Mohed LinkedIn | |
| Hamail LinkedIn | |
| X | `https://x.com/ascnddd` (already in) |
| Instagram (ascnd account, when it exists) | |
| Clutch | |
| DesignRush | |
| Dribbble | |
| Behance | |
| Crunchbase | |
| Awwwards project page (once published) | |
| CSS Design Awards page (once published) | |
