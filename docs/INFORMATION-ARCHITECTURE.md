# EMWA Website — Information Architecture & Navigation

**Ethiopian Media Women Association · የኢትዮጵያ መገናኛ ብዙሃን ባለሙያ ሴቶች ማህበር**
Prepared as the structural blueprint for the new EMWA digital platform.
Benchmarked against: UN Women, UNESCO, IWMF, Reuters Institute, BBC Media Action, DW Akademie.

**Design intent:** preserve the existing EMWA site's core sections (About, Programs, News, Membership, Contact) and expand them into a scalable, internationally credible IA. Nothing existing is discarded — it is reorganized and deepened.

---

## 1. Hierarchical Sitemap

```
Home  /
│
├── About  /about
│   ├── Our History                 /about/history
│   ├── Mission, Vision & Values    /about/mission-vision
│   ├── Strategic Plan              /about/strategic-plan
│   ├── Leadership & Board          /about/leadership
│   ├── Partners                    /about/partners
│   ├── Annual Reports              /about/annual-reports
│   └── Policies & Governance       /about/policies
│
├── Programs  /programs
│   ├── Women's Leadership          /programs/womens-leadership
│   ├── Media Development           /programs/media-development
│   ├── Training & Capacity Bldg    /programs/training
│   ├── Research                    /programs/research
│   ├── Advocacy & Gender Equality  /programs/advocacy
│   ├── Community Outreach          /programs/community-outreach
│   ├── Current Projects            /programs/current-projects
│   └── Past Projects               /programs/past-projects
│
├── News & Media  /news
│   ├── Latest News                 /news/latest
│   ├── Press Releases              /news/press-releases
│   ├── EMWA in the Media           /news/media-coverage
│   ├── Success Stories             /news/success-stories
│   ├── Campaigns                   /news/campaigns
│   ├── Photo Gallery               /news/photo-gallery
│   └── Video & Podcasts            /news/video-podcasts
│
├── Publications  /publications
│   ├── Research Papers             /publications/research-papers
│   ├── Reports                     /publications/reports
│   ├── Guidelines & Manuals        /publications/guidelines-manuals
│   ├── Policy Briefs               /publications/policy-briefs
│   ├── Newsletters                 /publications/newsletters
│   └── Case Studies                /publications/case-studies
│
├── Events  /events
│   ├── Upcoming Events             /events/upcoming
│   ├── Calendar                    /events/calendar
│   ├── Workshops & Training        /events/workshops-training
│   ├── Conferences                 /events/conferences
│   ├── Webinars                    /events/webinars
│   └── Past Events                 /events/past-events
│
├── Resources  /resources
│   ├── Toolkits                    /resources/toolkits
│   ├── Training Materials          /resources/training-materials
│   ├── Templates                   /resources/templates
│   ├── Media Resources (press kit) /resources/media-resources
│   └── FAQs                        /resources/faqs
│
├── Membership  /membership
│   ├── Why Join (Benefits)         /membership/benefits
│   ├── Eligibility                 /membership/eligibility
│   ├── Apply                       /membership/apply
│   └── Member Directory*           /membership/member-directory   (*members-only; portal-ready)
│
├── Get Involved  /get-involved
│   ├── Volunteer                   /get-involved/volunteer
│   ├── Partner With Us             /get-involved/partner
│   ├── Donate                      /get-involved/donate
│   └── Careers & Internships       /get-involved/careers
│
├── Contact  /contact
│   ├── General Inquiries           /contact/general
│   ├── Media Contact               /contact/media-contact
│   └── Visit Us                    /contact/visit
│
└── System pages
    ├── Search (overlay, global)    triggered from header · deep-linkable as /search?q=
    ├── 404 "Off air"               any unmatched URL
    ├── Privacy / Terms / A11y      /about/policies (until split into /legal/*)
    └── Sitemap (XML + HTML)        /sitemap.xml
```

**Depth rule:** maximum three levels (Home → Section → Page). Individual articles/events/publications become level 4 detail pages (`/news/latest/<slug>`) when the CMS lands — the URL scheme already accommodates this.

---

## 2. Navigation System

### 2.1 Primary navigation (header)
Order reflects visitor priority and matches peer organizations:
**About · Programs · News & Media · Publications · Events · Resources · Membership** — with **Get Involved** and **Contact** reachable from dropdowns, footer, and CTAs. (Seven items keeps the bar scannable; the two "action" sections are served by the persistent Donate / Become-a-member buttons.)

- Each item is a **link to its section landing page** and opens a **dropdown** (hover/focus, 350ms-safe, Escape closes) listing child pages with one-line descriptions.
- Active section is marked with a burgundy underline (`aria-current` styling).

### 2.2 Utility navigation (top bar, deep plum)
- Amharic tagline (language presence from the first pixel)
- **አማርኛ** language toggle (Phase 2: full bilingual mirror at `/am/*`)
- **Member Login** (future member portal entry)

### 2.3 Persistent CTAs (header right)
- **Search** (icon → full-screen overlay)
- **Donate** (ghost button)
- **Become a member** (primary button) — the site's #1 conversion goal.

### 2.4 Secondary navigation
On every leaf page: a sticky **"In this section"** sidebar listing sibling pages, current page highlighted. This is the horizontal-tab equivalent used by UNESCO/UN Women, kept vertical for scalability.

### 2.4a Visual archetypes (so no two sections look alike)
Every section declares a `layout` in `src/data/site.js`; the section page renders a distinct body for it, over a shared cinematic image hero:

| Section | Archetype | Body treatment |
|---|---|---|
| About | `editorial` | Heritage timeline + numbered "contents" index |
| Programs | `gallery` | Alternating full-bleed image / text rows |
| News & Media | `magazine` | Featured lead + 3-up image card grid |
| Publications, Resources | `library` | Sticky type-filter rail + document rows |
| Events | `agenda` | Date-forward agenda list + filter chips |
| Membership, Get Involved | `action` | Benefit cards + numbered 3-step flow |
| Contact | `contact` | Inquiry form + routed contact cards + office lines |

### 2.5 Footer navigation
1. **Newsletter band** (deepest plum) — quarterly signup.
2. **Brand column** — mission, address, email, phone, social links (Facebook, X, LinkedIn, YouTube, Telegram).
3. **Quick links** — four columns: About, Programs, Membership, Get Involved (top 5 pages each).
4. **Legal strip** — copyright, Privacy Policy, Terms of Use, Accessibility Statement.

### 2.6 Mobile navigation
- Burger → right slide-in drawer (designed, not shrunk): section rows in display type, chevron accordions reveal child pages, CTA pair pinned at bottom.
- Utility items collapse; Search stays in the header.
- All touch targets ≥ 44px.

### 2.7 Breadcrumbs
`Home / Section / Page` on every page below Home. Schema.org BreadcrumbList markup recommended at CMS stage.

### 2.8 Search
- Global overlay (⌘K-style), searches the full IA today; scales to content search (news, publications, events) with filters by **type, program area, year, language** when the CMS lands.
- Results grouped by section; keyboard navigable.

---

## 3. Page Specifications

Format: **Purpose · Primary/Secondary audience · Key content · Components · CTAs · SEO focus**

### Home `/`
- **Purpose:** Orient in 5 seconds; route the six audience types; convert to membership/donation.
- **Audience:** All — first-time visitors dominant.
- **Content:** Hero (tagline EN + AM, mission line, dual CTA, "on air" signature panel), impact stats, 4 featured programs, latest news (3), upcoming events (3), member testimonial (plum moment), featured publications (3), CTA band, newsletter.
- **CTAs:** Become a member (primary) · Explore programs · Donate.
- **SEO:** "Ethiopian Media Women Association", "women journalists Ethiopia". Organization + NGO schema.

### About `/about`
- **Purpose:** Credibility & transparency for funders and press.
- **Audience:** Donors, partners, journalists / new members, students.
- **Key pages:** History (timeline since 1999), Mission-Vision-Values, Strategic Plan (downloadable), Leadership & Board (profile grid: board / executive / staff tabs), Partners (logo wall + partnership model), Annual Reports (year-by-year archive with PDFs), Policies (bylaws, safeguarding, editorial independence).
- **CTAs:** Read annual reports · Partner with us.
- **SEO:** org history, governance, "EMWA board".

### Programs `/programs`
- **Purpose:** Portfolio view of all work; entry point for trainees and funders.
- **Audience:** Media professionals, donors / trainers, researchers.
- **Structure:** 6 thematic program pages + Current/Past projects. Each program page (CMS phase): overview, objectives, activities, outcomes, funder credits, related news/publications/events (cross-linked by tag).
- **CTAs:** Apply to a training · Fund this program · Partner.
- **SEO:** "media training Ethiopia", "women's leadership program".

### News & Media `/news`
- **Purpose:** Public voice; press self-service.
- **Audience:** Journalists, public / members, partners.
- **Key pages:** Latest (reverse-chron list with tag filters), Press Releases (dated, PDF-attachable), Media Coverage (external links), Success Stories (long-form member profiles), Campaigns (each with hashtag, assets, updates), Photo Gallery (albums by event), Video & Podcasts (embedded players + transcript links).
- **CTAs:** Media contact · Subscribe to newsletter.
- **SEO:** NewsArticle schema, per-story slugs.

### Publications `/publications`
- **Purpose:** Citable public library.
- **Audience:** Researchers, policymakers / journalists, students.
- **Structure:** Six type-based collections. Each item (CMS phase) gets a landing page: abstract, citation, authors, year, language(s), file downloads. Filters: type, year, language, program area.
- **CTAs:** Download · Cite · Request print copy.
- **SEO:** Report/ScholarlyArticle schema; stable URLs = citations.

### Events `/events`
- **Purpose:** Convening hub with registration.
- **Audience:** Members, media professionals / partners, trainers.
- **Structure:** Upcoming (cards with register CTA), Calendar (month grid), type collections (Workshops, Conferences, Webinars), Past Events (archive w/ recordings & materials).
- **CTAs:** Register · Add to calendar · Become a member (free access).
- **SEO:** Event schema (drives Google event surfaces).

### Resources `/resources`
- **Purpose:** Self-service learning & press kit.
- **Audience:** Members, trainers, students / journalists covering EMWA.
- **Key pages:** Toolkits, Training Materials, Templates, Media Resources (logos, boilerplate, photos — mirrors the brand guidelines), FAQs (accordion, grouped: membership / programs / donations).
- **CTAs:** Download · Share feedback.

### Membership `/membership`
- **Purpose:** The conversion engine.
- **Audience:** Women media professionals, journalism students.
- **Flow:** Why Join (benefits grid) → Eligibility (categories: full / associate / student) → Apply (multi-step form w/ progress indicator; autosave) → Member Directory (Phase 2, behind login).
- **CTAs:** Apply now (everywhere in section).
- **Future:** member portal — dues, certificates, directory, event priority.

### Get Involved `/get-involved`
- **Purpose:** Route every form of support.
- **Audience:** Donors, volunteers, employers/partners, job seekers.
- **Key pages:** Volunteer (roles + form), Partner (institutional partnership pathways), Donate (impact framing; bank transfer details now, payment gateway Phase 2), Careers & Internships (listings).
- **CTAs:** Donate · Volunteer · Apply.

### Contact `/contact`
- **Purpose:** Fast routing of inquiries.
- **Content:** General inquiries (form w/ topic select), Media Contact (named contact, phone, email), Visit Us (map, hours, directions).
- **Components:** Inquiry form (inline validation, success state), map embed, department emails.

---

## 4. User Journeys

| Persona | Entry | Path | Goal page |
|---|---|---|---|
| **Visitor** | Home | Hero → About → Programs | Newsletter signup |
| **Journalist (press)** | Google → News | Press Releases → Media Contact / Media Resources | Press kit download, media contact |
| **Researcher** | Google Scholar / search → Publications | Filter by type/year → item page | PDF download + citation |
| **Prospective member** | Home / social | Membership → Why Join → Eligibility → Apply | Application submitted |
| **Current member** | Utility bar | Member Login → Directory / Events | Event registration |
| **Partner organization** | About | Partners → Programs → Get Involved/Partner | Partnership inquiry |
| **Donor** | Home CTA / campaign link | Programs (evidence) → Annual Reports (trust) → Donate | Donation |
| **Government representative** | About | Policies → Publications/Policy Briefs → Contact | Policy brief download, formal contact |
| **Student** | Resources | Toolkits → Membership/Eligibility (student) → Events/Webinars | Student application |
| **Trainer** | Events | Workshops → Resources/Training Materials → Get Involved/Volunteer | Volunteer as trainer |
| **Media professional** | News / social | Success Stories → Programs/Training → Events/Upcoming | Training registration |

Cross-links embedded in the build: every section ends in a journey-appropriate plum CTA band (e.g. Programs → Partner; News → Media resources; Events → Membership).

---

## 5. URL & Label Conventions

- Lowercase, hyphenated, English slugs; stable forever (publications get cited).
- Section → child = strictly two segments; detail pages add one slug.
- Amharic mirror planned at `/am/<same-structure>` (hreflang pairs).
- Menu labels are short nouns ("Programs", not "What We Do") — the poetic titles live inside the pages as eyebrows ("What we do", "The library", "Stand with her").

## 6. Scalability Recommendations

1. **CMS next** (Headless — e.g. Strapi/Sanity/Decap): news, events, publications, people become collections; the IA above maps 1:1 to content types. The React app already renders every route from `src/data/site.js` — swap that file for API calls.
2. **Bilingual (Amharic) as Phase 2**, not retrofit: all UI strings centralized; Noto Sans Ethiopic already loaded; utility-bar toggle reserved.
3. **Member portal** (Phase 3): login in utility bar reserved; directory page stubbed.
4. **Donations gateway** (Phase 3): Donate page structured for local (Telebirr/CBE) + international (card) rails.
5. **Search** upgrade path: client IA-search today → indexed content search (Pagefind/Algolia) with type/year/language filters.
6. **Analytics events** to wire: membership application start/complete, donation click, publication download, event registration, newsletter signup.

---

*Implementation note: this document is mirrored in code at `src/data/site.js` — the single source of truth that renders the header dropdowns, mobile drawer, footer columns, breadcrumbs, search index, section landing pages and sub-pages. Change the IA there and the whole site follows.*
