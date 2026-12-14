# fhiriq.com restructure, papers first

Status: draft for Gene's approval, 2026-12-14. Nothing is built until he approves it.

## Intent

fhiriq.com is turning from a personal authority site into the site for one consultancy, FHIR IQ, with Eugene Vestel as principal. Today it has free reference material and a list of open-source projects, but nothing that takes a buyer from a problem they have to a call with Gene.

The fix is to publish white papers. Each paper is free to read, tied to a problem area Gene can sell work in, and ends with a link to book a call. Papers ship first because they are what is missing. Structure and navigation follow once there is something to organize.

## Readers and the action we want

- **Primary reader:** a health plan quality or Stars lead. Action: book a call.
- **Assessment buyers:** health systems (including rural hospitals) first, state agencies second. State buyers usually procure formally, so they also need a downloadable capability statement (phase 3).
- **Everyone else:** builders keep using /reference as before. Nothing they rely on is removed or gated.

## Problem areas

Gene sorted these into two groups.

**Sell now.** Each gets papers, a topic page and a priced offer.

| Area | Open-source work behind it | Offer |
| --- | --- | --- |
| Health plan quality and Stars | Open Quality | Digital quality measure review (exists) |
| AI on FHIR data | HealthClaw, /agentguide | Agent-on-FHIR review (exists) |
| Interoperability assessments | none | New, see below |

**Bets.** Each gets one paper and no offer. A call to action ("Is this your problem? Tell me") measures interest, and demand decides which bet gets an offer next.

- Provider data and credentialing (AINPI)
- Pharmacy data and analytics (RxGenie: rxgenie.us is a public live demo; its repo is private, so it is described as a demo, not open source)
- Consumer gaps in care (CareAgents)

**Folded in (my call, needs Gene's confirmation).** Rural health and TEFCA/HIE infrastructure become papers on the interoperability assessments page, not separate areas. The interoperability assessment covers state integrations and HIE connections, and the $50B CMS Rural Health Transformation Program names interoperability among its uses.

**The interoperability assessment offer.**

- Scope, as Gene described it: evaluate existing systems and state government integrations, and assess the organization's interoperability, current state versus future state.
- Proposed packaging (my call): a written current-state and future-state report with a phased roadmap and a readout session. It covers interfaces, the HIE, state systems such as Medicaid and immunization registries, and gaps against TEFCA, USCDI and the CMS interoperability rules.
- Proposed length and price ("4 to 6 weeks, From $20K") are placeholders. They do not go into `engagements.ts` until Gene gives the numbers. That file also feeds the chatbot.

## Goals

1. Publish papers that a Stars lead would forward to a colleague, with a working booking link at the end.
2. Give the three sell-now areas a page each, with papers, the relevant open-source work and the offer.
3. Measure interest in the bets with real clicks, not guesses.
4. Make the site read as one consultancy without dropping the free, ungated reference that sets it apart.

## Non-goals

- A new visual identity. Gene chose to restructure inside the current MONO design. A visual refresh can be its own project later.
- A light theme. The print stylesheet for papers (below) is a print rule, not a theme.
- Gating papers behind a sign-up.
- Moving the products onto fhiriq.com. Each keeps its own domain.
- LinkedIn changes. They are a follow-on that draws on the same facts in `profile.ts`, not part of this build.

## Anti-goals

This fails even if it ships if any of the following is true:

- A paper has an unsourced statistic, an invented case study or a client name.
- A paper reuses a client deliverable.
- A topic page promises an offer that does not exist, or a booking link with no open times.
- The site drops the product caveats: AINPI's synthetic seed, CareAgents as beta on synthetic records, HealthClaw never "HIPAA-compliant".
- The restructure orphans existing guides.

## Constraints

- **Repo rules.** Everything in CLAUDE.md still applies: no invented social proof, only live links, single sources of truth, motion never hides content, the claims check runs before every build.
- **Confidentiality.** Three drafts in `Areas/FHIR-Healthcare` were checked:
  - "SQL on FHIR complementary for NCQA HEDIS CQL" is headed "FOR NCQA as part of SOW1".
  - "HEDIS Market Data Quality Challenges" is marked "Prepared By Eugene Vestel for NCQA… As part of SOW1 deliverables".
  - These are NCQA work product. Neither is published, even reworded, without Gene's say-so on whether NCQA permits it.
  - "Getting Started with FHIR-Based HEDIS Measurement" has no client header. Its origin is unconfirmed.
- **Pharmacy sources.** Pharmacy papers use public sources only. The 2025-2026 pharmacy role is referred to only as "a pharmacy management system". The RxGenie folder holds that employer's confidential files, and none of them are a source.
- **The existing GenAI white paper.** `FHIR_IQ_GenAI_WhitePaper*.pdf` quotes "95% of enterprise AI projects fail", "$30-40B" and "2x more often" without sources. It is not republished as is. It could be the start of a rewritten AI-on-FHIR paper if every figure gets a primary source.
- **Figures.** Every figure in a paper is checked against its primary source (CMS, the state, the spec) when the paper is written. Search-engine summaries are not a source. The Rural Health Transformation numbers from this conversation are leads, not facts.
- **Review.** Gene reviews and approves the text of each paper before it merges.
- **Booking.** The booking link was checked on 2026-12-14 and had open times that week. Phase 1 checks it again before release. `ContactCTA` already pairs it with email.

## Approaches considered

- **A. Restructure inside the current design (chosen).** This adds papers, topic pages, the new offer, navigation and homepage changes, and keeps MONO. It ships papers soonest and keeps a design system that was finished across every route in the fall. Trade-off: it does not deliver the anthropic.com look Gene first mentioned. Their long-form reading layout is borrowed for papers instead.
- **B. Restructure plus a new visual identity.** It would deliver the referenced look. It also reopens a design system that was only just finished, and roughly doubles the work before the first paper ships.
- **C. Papers on Substack, light site changes.** It is the cheapest option. Papers would mix with newsletter posts, and Substack cannot put a booking link next to a priced offer. Dropped.

Gene picked A, papers first.

## Information architecture

Everything new lives under /reference, the existing desk. This avoids another orphaned top-level route like /cqlguide or /architectures.

| Route | What | Phase |
| --- | --- | --- |
| `/reference/papers` | Paper index: title, date, area, one-line abstract | 1 |
| `/reference/papers/<slug>` | One paper | 1 |
| `/reference/stars`, `/reference/ai-on-fhir`, `/reference/interoperability` | Topic pages for the sell-now areas | 2 |
| `/reference` | Gains a papers shelf (phase 1). Its tracks link to the topic pages (phase 2) | 1, 2 |
| `/consulting` | Gains the assessment offer once Gene sets a price | 2 |
| `/reference/interoperability` | Gains the capability statement download for state buyers | 3 |

**Navigation (my call, for Gene to check).** It stays at six items and gets no dropdown. Phase 2 changes it from

`Podcast · Newsletter · Lab · Reference · About · Work with me`

to

`Stars · AI on FHIR · Assessments · Reference · Podcast · Work with me`

- **Newsletter** comes off the nav. It is the same Substack as the podcast and stays reachable from /podcast, the footer and the sign-up form.
- **Lab and About** move to the footer and stay linked from the homepage.
- /lab itself is unchanged.

**Positioning surfaces (answered: Gene asked for FHIR IQ as the parent company).** Phase 2 rewrites the surfaces that currently present a personal reference desk:

- the homepage h1 and hero copy;
- the site title, description and OG alt text in `layout.tsx`;
- the JSON-LD, which gains an `Organization` (FHIR IQ) with Eugene as founder;
- `BIO` in `profile.ts`, the /about intro and the CLAUDE.md line that fixes the h1 wording.

The chatbot prompt follows automatically through `profile.ts` and `engagements.ts`.

The homepage `PATHS` section is replaced by the three sell-now areas, in this order: Stars, AI on FHIR, Assessments. Stars leads because its buyer is the primary reader (my call). This overrides the "agents first" ordering noted in CLAUDE.md and code comments. The free reference stays prominent on the homepage, directly below the areas.

## Paper format (my calls)

- **Source.** One MDX file per paper (`page.mdx` under its route) using the official `@next/mdx`. Gene can edit prose without touching JSX. This is the only new dependency.
- **Layout.** A shared `PaperLayout` provides:
  - title, subtitle, author (Eugene Vestel), published date and "last checked" date
  - area label and a short abstract
  - numbered sections
  - a footnoted sources list with links and access dates
  - the ending block
- **Typography.** Body text uses the existing `.measure` width and MONO tokens. No new colours.
- **Ending block.** Two variants:
  - sell-now papers: the offer name and price from `engagements.ts` plus `ContactCTA`;
  - bet papers: "Is this your problem? Tell me", an email/booking pair recorded as its own event so interest per bet can be counted.
- **Analytics.**
  - `ContactCTA` and TrackedLink carry a location string such as `paper:<slug>`.
  - Scroll depth comes from `PageAnalytics`.
  - No new event names are needed beyond the existing `contact_cta_clicked` with a location. If the bet ending needs a distinct name, it is `interest_signal` with `{area}`.
  - No personal data.
- **Print and PDF.** An `@media print` block scoped to paper pages prints dark text on white, hides nav and footer, and shows link URLs in the sources list. A reader can use "Save as PDF". No separately maintained PDF files.
- **Claims check.** `scripts/check-claims.mjs` is extended to scan `.mdx`, so papers go through the same banned-claims check as pages.
- **Search and sharing.** Each paper has metadata and a sitemap entry. The OG image is the site default unless the builder finds a per-paper image trivial.

## Phases

**Phase 1: papers (ships on its own).**

- `@next/mdx` setup
- `PaperLayout` and the print stylesheet
- the `/reference/papers` index and the shelf on /reference
- the first paper, approved by Gene
- sitemap entries
- re-checking the booking link
- the claims check passing

**Phase 2: structure.**

- the three topic pages
- the assessment offer in `engagements.ts` (with Gene's price)
- the nav change and the homepage lead section
- the CLAUDE.md rewrite (below)
- one paper per sell-now area by the end of the phase

**Phase 3: bets and state buyers.**

- one paper each for provider data, pharmacy and consumer gaps
- the capability statement page/PDF (needs Gene's entity details)

**Follow-on: LinkedIn.** Drafted from `profile.ts`. Shape:

- current roles side by side at the top (FHIR IQ principal, Out of the FHIR, HealthClaw, SQL on FHIR);
- NCQA FHIR advisor (contract, 2025) as the anchor credential;
- full-time history below;
- papers in the Publications section.

Gene pastes it in himself. Whether to list his current full-time role there is his decision.

## CLAUDE.md rules that change (in phase 2, with Gene's explicit yes)

- "Do not 'correct' this toward product-startup positioning" → the site is FHIR IQ, a consultancy with Eugene as principal, organized by problem area. It still has no invented social proof.
- "Frame these as community/personal work, not FHIR IQ products — there is no commercial angle" → the open-source projects are still free and still described by what they give someone. On topic pages they also appear as the working basis for a paid engagement. This is a real change in framing and needs Gene's explicit yes.
- "/lab is framed as tools other people can use without engaging anyone" → unchanged. /lab stays as is.
- Add RxGenie (rxgenie.us, returns 200 on 2026-12-14; private repo) to the "Currently live" list as a live demo.
- Add the paper rules: sources, confidentiality, Gene approves each paper, MDX location.

## Decided by Gene on 2026-12-14

- **First paper:** health plan quality and Stars, written from public sources only.
- **NCQA drafts:** off-limits. The SOW1 drafts are not adapted, quoted or used as an outline.
- **"Getting Started with FHIR-Based HEDIS Measurement":** not used either. Its origin is unconfirmed, and Gene's mail has no record of it.

## The first paper (phase 1)

- **Reader:** a health plan quality or Stars lead.
- **Sources:** public sources only, each fetched and cited at writing time. These include:
  - the CMS Star Ratings Technical Notes and the current Rate Announcement;
  - published cut points and measure weights;
  - NCQA's public HEDIS digital measurement pages;
  - the CMS dQM and FHIR materials;
  - Open Quality's own published packages.
- **Scope (my call):**
  - what is changing in how Stars measures are produced, with digital and FHIR-based measurement as the thread;
  - what a plan can check in its own data before the numbers are final.

  It can name CAHPS, HOS and Part D measures where the public sources do. It does not promise work on them.
- **Ending (my call):**
  - "Book a call", via `ContactCTA`;
  - the existing digital quality measure review named as the engagement it leads to;
  - no new or broadened offer until Gene settles the Stars offer scope (question 1 below).
- **Review:** Gene approves the text before it merges.

## Questions still open (needed before phase 2 or 3, not phase 1)

1. **Stars offer scope (phase 2).** The existing measure review traces eCQM/HEDIS measures through CQL and SQL. A Stars lead also cares about CAHPS, HOS, Part D adherence and cut points. Is the Stars offer the measure review as it is, or a broader Stars review?
2. **Assessment offer (phase 2).** Length and starting price.
3. **Folding in (phase 2).** Confirm that rural health and TEFCA/HIE are papers under interoperability assessments.
4. **Products in a commercial frame (phase 2).** Is it OK for the open-source projects to appear next to paid offers on topic pages? This is the CLAUDE.md change above.
5. **Capability statement (phase 3).** The legal entity (FHIR IQ or Vestel AI LLC), SAM/UEI registration, NAICS codes, any certifications. Gene's mail has no SAM.gov record. None of it is invented.

## Left to the builder

- Component structure inside `PaperLayout`, class names, MDX component mapping.
- Exact nav label wording within the six-item constraint.
- Per-paper OG images, if trivial.
- The order of tasks within a phase.
