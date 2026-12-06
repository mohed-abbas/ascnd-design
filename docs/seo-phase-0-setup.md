# SEO / GEO — Phase 0: accounts, domain and profiles

Prepared 2026-12-06. Phase 0 is the work only the founders can do: DNS, account
sign-ups and verification. No code changes. Do it before (or alongside) Phase 1,
because Search Console and Bing only start collecting data once verified.

Phase 1 (on-site code: titles, JSON-LD, `/pricing` h1, alt text, `llms.txt`)
**needs the outputs listed in §6** — mainly the final profile URLs.

---

## 0. What's true right now (checked 2026-12-06)

| Thing | State |
|---|---|
| Registrar / DNS | Namecheap, BasicDNS (`dns1/dns2.registrar-servers.com`) |
| `ascnd.design` | ✅ A records → Vercel (`64.29.17.1`, `216.198.79.1`), verified on project `ascnd-design` |
| `www.ascnd.design` | ✅ **Fixed 2026-12-06** — 308 redirect → `ascnd.design` (path kept), CNAME at Namecheap, own TLS cert (§1). |
| `ascnd-design.vercel.app` | ⚠️ Serves the full site with `200`, indexable. Its canonical points at `ascnd.design`, so Google *should* fold it in, but a redirect is cleaner. |
| http → https | ✅ 308 |
| Email | Zoho (MX + `zoho-verification` TXT + SPF). **Don't touch these records.** |
| robots.txt / sitemap.xml | ✅ live, sitemap lists 5 URLs |
| Search Console | ✅ **Verified 2026-12-06** — Domain property `sc-domain:ascnd.design`, sitemap submitted, `/` and `/pricing` already indexed (§2) |
| Bing | ✅ **Added 2026-12-06** — imported from Search Console, sitemap + all 5 URLs submitted (§3) |

---

## 1. Fix `www` — ✅ done 2026-12-06

Follows `docs/hosting-vercel-and-domain.md` §6, step 6 — the apex stays primary.

1. ~~**Vercel**: add `www.ascnd.design` as a 308 redirect to `ascnd.design`~~ — **done
   2026-12-06.** Vercel currently flags it *Invalid Configuration* because the DNS record
   below doesn't exist yet; that clears on its own once it does.
2. ~~**Namecheap**~~ — **done 2026-12-06.** **Namecheap** → Domain List → `ascnd.design` → Manage → **Advanced DNS** → Add New Record:

   | Type | Host | Value | TTL |
   |---|---|---|---|
   | CNAME Record | `www` | `a4891a4961f98ffe.vercel-dns-017.com.` | Automatic |

   That value is the project-specific CNAME Vercel recommends for this domain (fallback:
   `cname.vercel-dns.com.`). If Namecheap rejects the trailing dot, drop it.
   If there's an old `www` record (e.g. Namecheap's parking CNAME), delete it first.
   Host is just `www` — Namecheap appends the domain.
3. Wait for Vercel to show the domain as Valid (minutes, occasionally up to an hour), then check:
   ```bash
   curl -sI https://www.ascnd.design/ | grep -i 'http/\|location'
   ```
   Expect `308` and `location: https://ascnd.design/`.

   ✅ Verified 2026-12-06 on both Vercel edge IPs: `/` and `/pricing` → 308 to the apex
   with the path kept. Gotcha hit on the way: Vercel did **not** auto-issue the `www`
   certificate within 5 minutes of the CNAME going valid (TLS failed with a cert for
   `ascnd.design` only), so it was issued manually (Vercel → `issue_cert` for
   `www.ascnd.design`, auto-renew on). If `www` ever shows a cert error, check that first.
   A Mac that looked `www` up before the record existed may cache "not found" for a while —
   `sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder` clears it.

**Optional — the `.vercel.app` duplicate.** In the same Domains screen, if Vercel lets you
edit `ascnd-design.vercel.app`, set it to redirect to `ascnd.design`. If it doesn't, leave it:
the canonical tag already covers it. Check Search Console's *Pages* report in a couple of
weeks for "Duplicate, Google chose different canonical than user" on that host.

---

## 2. Google Search Console — ✅ done 2026-12-06

**State:** Domain property `ascnd.design` verified via TXT
`google-site-verification=na58TtJJDg_1OjLzggaPfuIcMAMzuXa2MVTvzTPk92w` on `@` at Namecheap.
**Never delete that TXT record** — Search Console un-verifies the property if it disappears.
`https://ascnd.design/sitemap.xml` submitted. URL Inspection: `/` and `/pricing` are
already **"URL is on Google"**, so indexing was *not* re-requested; request it for both
right after Phase 1 deploys, so Google picks up the new titles and structured data sooner.
Still open: add the second founder as an Owner (step 6).

The original steps, for reference:

**Which Google account:** don't hang this on one founder's personal account. Either make a
shared Google account for the business (you can create one with the existing
`contact@ascnd.design` address — *Create account → use my current email address*), or verify
with one account and immediately add the other founder as an **Owner** (step 6).

1. Go to `search.google.com/search-console` → **Add property** → choose **Domain** (the left
   box, *not* URL prefix) → enter `ascnd.design`.
   A Domain property covers `www`, `http`, `https` and every subdomain in one go.
2. Google shows a TXT value: `google-site-verification=…`. Copy it.
3. **Namecheap → Advanced DNS → Add New Record:**

   | Type | Host | Value | TTL |
   |---|---|---|---|
   | TXT Record | `@` | `google-site-verification=…` | Automatic |

   Keep the existing Zoho TXT and SPF records. A domain can have several TXT records.
4. Back in Search Console → **Verify**. If it fails, wait 15–60 min and retry. Check from a
   terminal:
   ```bash
   dig +short ascnd.design TXT
   ```
5. **Sitemaps** (left menu) → enter `sitemap.xml` → Submit. Status should read *Success* with
   5 discovered URLs.
6. **Settings → Users and permissions** → add the other founder as **Owner**.
7. **URL Inspection** (search bar at the top) → inspect each URL below → **Request indexing**.
   Do the first two first; there's a small daily quota.
   - `https://ascnd.design/`
   - `https://ascnd.design/pricing`
   - `https://ascnd.design/terms`, `/privacy`, `/refunds`
8. On the homepage inspection, click **View crawled page → Screenshot / HTML**. Confirm Google
   sees the hero headline and the section text, not just the intro loader.

**Leave Phase 1 for after verification?** No — they're independent. But Phase 1's titles and
structured data show up in Search Console faster when the property already exists.

---

## 3. Bing Webmaster Tools — ✅ done 2026-12-06

**State:** signed in with the same Google account as Search Console, site imported via
*Import from Google Search Console* (Bing was granted **view-only** Search Console access —
`webmasters.readonly` — which it uses to re-check verification; revoke it in the Google
account's third-party access page only if you also re-verify Bing another way).
`https://ascnd.design/sitemap.xml` submitted, and all 5 URLs sent via URL Submission
(quota is 100/day). Bing says reports take up to 48 h to appear.

Gotchas: the import dialog lists a Domain property oddly (as just "http", 0 sitemaps) —
it imports fine anyway, but the sitemap does **not** come across; submit it by hand, as
done here. Still open: add the other founder under Settings → User management.

The original steps, for reference:

This matters more for GEO than its search share suggests: ChatGPT search and Microsoft Copilot
draw on Bing's index.

1. `bing.com/webmasters` → sign in (Microsoft, Google or GitHub account).
2. Choose **Import from Google Search Console** → authorise → select `ascnd.design`.
   This imports the site, verification and sitemap in one step. (Do §2 first.)
   - If you'd rather not link the two: *Add site manually* → verify with the DNS CNAME
     option Bing offers, added in Namecheap the same way as above.
3. **URL Submission** → submit `https://ascnd.design/` and `https://ascnd.design/pricing`.
4. Settings → add the other founder as a user.

IndexNow (instant re-crawl pings on every deploy) is a small code change — it's on the
Phase 1 list, nothing to do here.

---

## 4. Google Business Profile — skip

Google only allows a profile for businesses that meet customers in person, at an address or
within a service area. ascnd is remote and online-only, so it doesn't qualify, and profiles
that break this rule get suspended. Revisit only if you ever open a physical studio. The
profiles in §5 do the same job for an online business.

---

## 5. Profiles on other sites

Search engines and AI models build their picture of "ascnd" by matching the same name,
description, logo and URL across many sites. **Consistency is the whole point**: copy the
text below exactly; don't rewrite it per platform.

### 5.1 The copy kit

| Field | Value |
|---|---|
| Name | `ascnd` (always lowercase) |
| Website | `https://ascnd.design` (exactly this — no `www`, no trailing path, no UTM tags) |
| Contact email | `contact@ascnd.design` |
| Founded | 2026 |
| Founders | Mohed Abbas (co-founder, engineering) · Hamail Khan (co-founder, design) |
| Location | **Decide** (see note below) |
| Category / industry | Design Services (LinkedIn) · Web Design / UX/UI Design (directories) |
| Size | 2–10 / "2 employees" |
| Logo | the stacked double chevron, white on sky `#62abff` (`app/icon.svg`). Most sites want a square PNG ≥ 400×400 — export from the Figma logo frame. |

**Tagline (≤ 60 chars)**
> your design and front-end team, without the hiring

**Short description (≈ 160 chars — X bio, directory summaries, meta-style fields)**
> ascnd is a design and front-end subscription for startup founders. unlimited brand, web and product design, shipped as real code. pause anytime.

**Long description (LinkedIn About, Clutch, Crunchbase, DesignRush)**
> ascnd is a design and front-end engineering subscription for startup founders who need a senior team but aren't ready to hire one.
>
> subscribe, add as many requests as you like, and get work back in a few business days: brand identity, websites, product UI, pitch decks. every design ships as real, hand-coded front-end (next.js + gsap), not just figma files.
>
> two ways to work with us:
> - subscription — $5,995/month. one request at a time, worked continuously. unlimited requests and revisions. pause or cancel anytime.
> - fixed sprint — from $10,995. a defined scope shipped in a set window, for launches and rebrands.
>
> founded by mohed abbas (engineering) and hamail khan (design). remote, working with founders worldwide.
>
> https://ascnd.design

The prices match `components/sections/pricing/pricing-data.ts` and the product brief. If a
price changes, update every profile — stale prices on third-party sites are exactly what AI
answers end up quoting.

**Location note:** the legal pages already say ascnd is a sole proprietorship based in
Pakistan, with Islamabad courts. Most profile forms require a country. Options: list
*Islamabad, Pakistan* with "remote, worldwide" in the description, or list only the country
where a city is optional. Your call — just keep it the same everywhere.

### 5.2 Where, in priority order

Tick each off and **paste the final URL into the table in §6** — Phase 1 needs them.

| # | Profile | Why | Notes |
|---|---|---|---|
| 1 | **LinkedIn company page** | Strongest identity signal for a B2B service; founders' profiles link to it | Create from a founder's account → *For Business → Create a Company Page → Company*. Then **both founders** set their current position to "co-founder @ ascnd" (select the page from the dropdown so it links). |
| 2 | **Founders' personal profiles** (LinkedIn, X) | AI answers about a two-person studio lean on the founders | Add "co-founder @ ascnd" and the link `https://ascnd.design` to bio/website fields. |
| 3 | **X** — `@ascnddd` (already exists) | Already linked from the site | Update bio to the short description, website field to `https://ascnd.design`, profile picture to the logo. |
| 4 | **Instagram** — ascnd account | The site currently links to Hamail's personal profile | When the ascnd account exists, send the URL — `SOCIAL_URLS.instagram` in `lib/nav-links.ts` gets swapped in Phase 1. |
| 5 | **Clutch** (`clutch.co`) | Frequently cited in "best agency" AI answers and listicles | Free profile. Reviews are verified by Clutch with the client directly — only invite clients who'd genuinely review ascnd's work. Don't write reviews for them. |
| 6 | **DesignRush** | Ranks for "design agency" searches; free listing | Use the long description. |
| 7 | **Dribbble** + **Behance** (studio accounts) | Design-intent searches and image search; backlinks | Post 3–4 real project shots each, each with a line of context and a link back. These become the seeds of the Phase 2 case studies. |
| 8 | **Crunchbase** (organization) | Feeds many data aggregators that AI models read | Free org profile; add both founders as people. |
| 9 | **Product Hunt** | High-authority link + launch traffic | **Don't launch yet.** Create the maker profiles now; the launch itself needs its own plan (gallery, first comment, timing). |

Leave the rest (G2, Upwork, Fiverr, generic directories) for later. Low-quality directories
add nothing, and spammy ones can hurt.

---

## 6. Baselines + what to send back for Phase 1

### 6.1 Record a baseline (10 min)

So you can tell later whether anything worked:

- **PageSpeed:** run `pagespeed.web.dev` on `https://ascnd.design/` — note the **mobile** and
  **desktop** Performance + SEO scores and the LCP time. (Couldn't run it from here; Google's
  free API quota was exhausted.)
- **AI answers:** ask ChatGPT (with search), Perplexity, Gemini and Claude each of:
  1. "what is ascnd.design?"
  2. "best design subscription for SaaS startups"
  3. "design subscription that ships real code, not just figma files"

  Screenshot or note whether ascnd appears and what they say. Repeat monthly.

### 6.2 Fill this in and hand it back

| Item | Value |
|---|---|
| `www` redirect working? | ✅ 2026-12-06 |
| Search Console verified + sitemap submitted? | ✅ 2026-12-06 (second owner still to add) |
| Bing verified? | ✅ 2026-12-06 (second user still to add) |
| LinkedIn company page URL | |
| X URL | `https://x.com/ascnddd` |
| Instagram (ascnd) URL | |
| Clutch URL | |
| DesignRush URL | |
| Dribbble URL | |
| Behance URL | |
| Crunchbase URL | |
| Mohed — LinkedIn URL | |
| Hamail — LinkedIn URL | |
| Location wording chosen | |
| Square logo PNG (≥ 400×400) path | |
| PageSpeed baseline (mobile / desktop) | |

Phase 1 uses these for the `Organization` JSON-LD (`sameAs`, `founder`, `logo`), the
Instagram link swap, and the `llms.txt` summary. Profiles that aren't ready yet can be added
later — every `sameAs` addition is a one-line change.
