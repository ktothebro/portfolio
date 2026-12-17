# Portfolio Design System & Editorial Direction

**Owner:** Kai Brown  
**Version:** 1.0 · December 2026  
**Status:** Living design baseline for the React/TypeScript portfolio

## 1. Purpose and audience

The portfolio should help early-career software engineering and applied AI recruiters quickly identify relevant qualifications, then give engineering hiring managers evidence of technical judgment, implementation and impact. Secondary audiences include engineers and collaborators.

The intended experience is: identity → relevant work → problem → solution → technical evidence → professional contact.

A visitor should understand what a project does and why it matters before being asked to inspect technical details. Demonstrate capability through evidence, not ornamental complexity.

## 2. Design philosophy

**Neo-Swiss Technical Editorial** combines strong typography, structured alignment, generous whitespace, contemporary geometric styling and project-centered storytelling.

- Clarity before decoration. Remove labels, numbers, headings and instructions that add no information.
- Evidence before claims. Use real screenshots, explicitly identified simulations, verified outcomes and attributed research.
- Context before complexity. Explain the human or business problem before presenting technical artifacts.
- Progressive disclosure. Offer concise summaries first, with optional deeper exploration.
- Distinct project identities, consistent portfolio navigation.
- Design for scanning and accessibility; avoid requiring visitors to read every paragraph.
- Avoid dashboard-like walls of cards when a simple editorial section works.

## 3. Visual foundations

### Color tokens

| Token | Homepage | AffirmaJourney | MaintenanceFlow |
|---|---|---|---|
| Background | #F5F6FA (light) / #1E272E (dark section) | #211D2B; retain existing darker canvas if used | #F7F3E8 |
| Surface | Light neutral / dark neutral | #2C2639 | #FFFFFF |
| Primary text | #1E272E on light; light text on dark | #F5F3FA | #263B35 |
| Accent | #269A80 | #F47735 | #23764F |
| Secondary accent | Existing neutral/teal | #9564E8 | #DF7743 |
| Highlight | Existing focus treatment | #FFBE55 | Accessible green or sienna treatment |

Use these as semantic tokens scoped to each theme. Preserve established implemented shades where they differ intentionally; do not globally override heading or link colors to fix an individual card. Never use white text on cream surfaces. Sienna and violet are accents, not automatic body-text colors. Verify contrast and focus visibility.

### Typography and spacing

- Use Archivo Black for the homepage name, preserving the existing moderate hero scale. Use the existing sans-serif family for project headings and body copy.
- Project titles and major editorial section headings (The Problem, The Solution) should have comparable large, bold visual weight. Keep subordinate headings clearly smaller.
- Starting scale: project/section headings clamp(2rem, 4vw, 3.5rem); body text 1–1.125rem with line-height around 1.5–1.65; captions smaller but readable. These are defaults, not mandatory pixel-perfect sizes.
- Back to Home label: maximum 17px at default browser settings. Use content-sized dimensions; avoid viewport-relative transforms that accidentally enlarge the entire control.
- Use an approximately 1100px centered content container with auto margins and responsive horizontal gutters (roughly 20–40px). Keep the same natural left edge across sections. Use wider bounded containers only where interactive detail truly needs space.
- Use a consistent spacing scale (8, 16, 24, 32, 48, 64px). Give sections breathing room without creating empty screens.
- Prefer left-aligned text within centered containers. Center an evidence image when appropriate. Preserve image aspect ratio and avoid horizontal overflow.

## 4. Homepage

- Hero: name, concise Cornell/professional introduction, Backend Systems / Applied AI / Product Engineering, professional links.
- Keep the opening uncluttered. Remove redundant corner labels and decorative section numbering.
- Selected Work: project cards should state the problem/purpose, relevant engineering focus, and what the visitor will see after clicking.
- Default to a clear vertical reading order; a wider-screen grid is acceptable only if previews remain legible and useful. Do not imply that asymmetry itself improves usability.
- Use the project palette within each card. Ensure the entire intended link target is discoverable and keyboard accessible.
- Homepage professional links, in order: Résumé (`${import.meta.env.BASE_URL}Kai-Brown-Resume.pdf`, new tab), LinkedIn (https://www.linkedin.com/in/kai-r-brown/), Contact Me (mailto:ktothebro@gmail.com). Do not show GitHub on the homepage.
- On each project page, one monospaced line sits under the role and date, before the first narrative section. AffirmaJourney: ASP.NET Core · SQL Server · Azure · Microsoft Entra ID. MaintenanceFlow: Applied AI · Product Strategy · Workflow Design · Interactive Prototyping. About 15–17px, muted project accent, no badges or borders.

## 5. Shared project-page layout

A project is an immersive chapter within the portfolio, not a separate disconnected site.

- Use the shared project shell and consistent centered content alignment.
- Back to Home is an explicit, angular editorial tab with the homepage light/charcoal/teal identity. Anchor it to the viewport’s upper-left corner, not the centered content column. Reserve space above the title so the tab does not shift or overlap project content.
- Entry: homepage retracts from bottom-right toward top-left, revealing the project.
- Return: homepage expands from top-left toward bottom-right; the return tab shrinks toward the upper-left, synchronized with the existing animation.
- Keep the animation short (roughly 350–450ms), preserve previous homepage scroll position, direct project URLs and browser back/forward, and honor reduced motion.
- Prevent background page interaction while the project is active. Ensure focus is logically restored when returning.

Suggested page narrative: project introduction → problem → solution/contributions → interactive technical evidence. Add outcomes or lessons only if they provide genuine value.

## 6. AffirmaJourney — technical editorial

**Goal:** demonstrate backend systems engineering, reliability and workflow orchestration.

- Open with a single-column, left-aligned narrative in the centered page container (about 1100px). Give each section roughly 48–72px of vertical space on a wide screen, and scale type down on smaller screens. Do not use cards, metadata strips, or section numbers in this introduction.
- Order: title, “Enterprise Sales Automation Platform,” internship line, the savings figure, The Challenge, My Contribution, The Engineering Problem, then the state-flow diagrams directly afterward.
- Show “$50K+” in bold orange at about 96–112px on a wide screen, with “Annual licensing savings across my internship projects” directly underneath. Keep that qualification prominent. Follow it with one sentence on replacing third-party sales automation. Do not use an Impact heading.
- Set body copy at about 22–24px with a 1.6 line height and a measure of about 65 characters of prose. My Contribution uses three left-aligned items with small orange markers. Set the prospect-response question apart at about 36–44px.
- Keep the dark orange/violet identity. Remove redundant AJ / STATE FLOW, SEQUENCE × STEP and PROJECT labels.
- Wide layout, from about 960px: two equal columns with a 22px gap, using the full editorial width. Each panel is about 65vh and no taller than 700px, and both panels match. Keep the Sequence status and Step status headings. Do not show summary cards or state counts. Below that width, stack the diagrams. Node labels render at about 16–18px, and the whole machine fits without panning.
- Before any state is opened, Sequence status gives Running a slow orange pulse and one semibold monospaced note, “Click to explore ↘,” on a single line immediately above it. The note stays about 17px and does not scale down with the diagram. The first node selection in either diagram removes both, and they stay gone. Hover or keyboard focus brightens a state and marks its outgoing transitions and destinations. That hint yields to an active selection in the same diagram.
- Selecting a state highlights it and its incoming and outgoing transitions, and dims the rest. A popover sits beside that state, stays inside the viewport and clear of the Back to Home tab, and explains the state and what can happen next in plain language taken from the model. Escape, clicking outside, or selecting the same state again dismisses it. Another state replaces it. When the diagrams stack, use an accessible bottom sheet instead of the popover. Wheel scrolling over a diagram moves the page.
- Future guided scenarios may illustrate pause/resume, cancellation, failure and completion. Derive semantics from the verified model rather than inventing transitions.
- Avoid confidential company details, unapproved screenshots and unverified metrics.

## 7. MaintenanceFlow — warm editorial

**Goal:** demonstrate applied AI and product engineering directed at real resident and property-manager needs.

Use a left-aligned container about 80vw wide, capped at 1400px. Stack every heading above its paragraphs. No 30/70 heading grids and no hairline section rules. Leave clear space between sections, about 60% of the earlier editorial gaps. Square geometry only: no cards, shadows, or rounded narrative containers. Body text about 22–26px with a measure near 65ch. Section headings about 44–56px. Below about 860px, the opportunity pair and the two prices stack.

- The title uses the full container width on one line. Size it to the container so “MaintenanceFlow” never breaks mid-word, and keep it much larger than the section headings. Give the subtitle and course line clear space beneath it.
- The Problem opens with the winter-heater sentence set larger than the body, then the rest of the narrative underneath.
- The Opportunity is a full-bleed forest-green band (#23764F) that reaches both viewport edges, with cream type and moderate vertical padding. “3.3” is about 160–200px, with its label underneath and the Hemlane explanation beside it. Bold “330 maintenance requests” and “50–500 residential units.” No source URL is on file.
- Our Solution and My Contribution stay on the cream surface: a large heading, then readable paragraphs.
- The Business Case gives the adoption question strong emphasis. $1.50 (green, proposed) and $1.49 (sienna, estimated) are about 110–140px, with labels directly beneath, using the width of the container and stacking on small screens. These are proposed and estimated figures, not realized savings.
- The AI Challenge sets “There’s water leaking in my apartment.” at about 48–64px. A short sienna bar is the only accent. Do not put a vertical rule on the quote.
- What I Learned returns to a single column. The last sentence is a prominent closing statement.
- Behind the Request uses the full container width. The conversation takes about 70% of that width on a wide screen, with extracted information in the remaining 30%. On small screens the conversation stacks above the side panel.

1. **Introduction** — MaintenanceFlow, “AI-Powered Property Maintenance Coordination,” and “Digital Business Strategy · Cornell University · Fall 2026.”
2. **The Problem** — the winter heater scene, then the property manager’s incomplete reports, then “Both sides are waiting for information the other needs.”
3. **The Opportunity** — “3.3” in oversized green, with “Maintenance requests per unit annually” directly underneath. Cite the 2026 Hemlane analysis of 193,000 requests and the 3.3 requests per unit in 2024 as text. No source URL is on file, so do not invent one. Bold “330 maintenance requests” and “50–500 residential units.”
4. **Our Solution** — unstructured reports become work orders; recurring heater repairs; property history; possible Buildium and AppFolio integration without claiming those integrations exist.
5. **The Business Case** — the question “Is automation enough to justify adoption?” set well above the body size. Show $1.50 (proposed subscription, green) and $1.49 (estimated administrative savings, sienna) at about 110–140px, side by side on wide screens and stacked on small screens, with labels directly beneath. These are proposed and estimated figures, not realized savings. Explain that administrative savings alone would barely cover the price.
6. **My Contribution** — product strategy, market analysis, value proposition, and the interactive simulation.
7. **The AI Challenge** — the emergency-versus-routine question, then the resident line “There’s water leaking in my apartment.” at about 48–64px, with a short sienna accent and no vertical quote rule. State that managers keep responsibility for consequential decisions.
8. **Behind the Request** — keep the scripted scenarios and decision logic. The introduction is “Select a scenario to explore how MaintenanceFlow turns a resident report into a work order.” with the smaller muted line “Interactive demonstration using scripted responses.” Choosing any scenario, including the one already selected, restarts it at the first question. An answer submits and advances immediately; stages with no decision play through without a Continue, Back, or Reset button. Three equal scenario buttons span the simulation width, stack on narrow screens, and use a solid green active state with white text. The conversation keeps earlier messages, uses about 20–22px text, and offers large answer buttons instead of radios. A single green-dot status sits above Extracted information. The recommendation and draft work order appear when the run concludes.
9. **What I Learned** — after the simulation, in a single column. Close with the sentence about evaluating AI features through operational and financial outcomes, set as a prominent statement.

## 8. Interactive artifact standard

Build interactions that screenshots cannot replace: changing state, making choices, exploring relationships and observing outputs.

- Identify what the visitor can do with short, nearby cues.
- Keep inputs and relevant outputs close together; avoid forcing scrolling between a selection and its explanation.
- Use visible selection, progress, reset and clear exit controls.
- Provide concise explanations first, optional details second.
- Avoid color-only meaning; use labels, icons or text.
- Support keyboard operation, touch, focus indication and reduced motion.
- Keep simulations honest and independent of paid APIs unless an explicitly approved requirement calls for them.
- Preserve function and content at narrow, medium and wide viewport sizes.

## 9. Evidence and usability basis

| Finding | Design response |
|---|---|
| Portfolio reviewers need quickly accessible evidence, but review time is a barrier (Weber, 2018). | Concise previews, context first, deeper artifacts on demand. |
| People tend to scan online material (Moran, 2020). | Descriptive headings, short paragraphs, readable hierarchy. |
| Position and distinctiveness affect attention (Still, 2018). | Deliberate ordering, contrast and alignment, rather than assuming size alone controls attention. |
| Meaningful interaction can support comprehension (Patwardhan & Murthy, 2015). | Purposeful state and AI workflow exploration. This educational study motivates the design; it does not prove this portfolio improves recruiter comprehension. |
| Course peer testing: project context and impact unclear; inspector required excessive scrolling; return navigation was hard to find. | Context before diagrams, adaptive inspector, explicit shared return tab. |

### Research references

- Ball, C. E., Sheppard, J., & Arola, K. L. (2022). *Writer/designer: A guide to making multimodal projects* (3rd ed.). Bedford/St. Martin’s. Chapters 2–3.
- Moran, K. (2020, April 5). *How people read online: New and old findings*. Nielsen Norman Group. https://www.nngroup.com/articles/how-people-read-online/
- Patwardhan, M., & Murthy, S. (2015). When does higher degree of interaction lead to higher learning in visualizations? Exploring the role of ‘interactivity enriching features’. *Computers & Education, 82*, 292–305. https://doi.org/10.1016/j.compedu.2014.11.018
- Still, J. D. (2018). Web page visual hierarchy: Examining Faraday’s guidelines for entry points. *Computers in Human Behavior, 84*, 352–359. https://www.psychofdesign.com/jeremiah/Still_2018.pdf
- Weber, K. (2018). Employer perceptions of an engineering student’s electronic portfolio. *International Journal of ePortfolio, 8*(1), 57–71. https://files.eric.ed.gov/fulltext/EJ1177608.pdf
- Buildium. (2026). *2026 Property Management Industry Report*, Section 4 (Maintenance). The chart remains in `public/`; the MaintenanceFlow narrative no longer displays it.
- Hemlane. (2026). Analysis of maintenance requests, cited on the MaintenanceFlow page for the 3.3 requests-per-unit figure. No source URL is stored in the project.

## 10. Future change protocol

Before proposing or implementing a change:

1. Identify the audience need or usability problem.
2. Inspect existing components, tokens and behavior.
3. Choose the simplest solution consistent with this document.
4. Keep shared changes reusable and project-specific styling scoped.
5. Verify the change does not regress navigation, interaction, responsiveness or accessibility.
6. Run the existing build and relevant tests; report checks actually performed.
7. Update this document when an intentional design decision supersedes a baseline rule. Record why.

### Acceptance checklist

- [ ] Clear professional/project identity and purpose without scrolling through unnecessary text.
- [ ] Centered, bounded content with responsive gutters; no unintended horizontal overflow.
- [ ] Correct theme colors, readable typography and accessible focus/contrast.
- [ ] Evidence appears in context, with accurate attribution and verified claims.
- [ ] Interactive content provides meaningful information beyond screenshots.
- [ ] Back to Home remains clear, properly sized and consistently positioned.
- [ ] Direct routes, history, scroll restoration and reduced motion still work.
- [ ] No unrelated redesign or new dependency without justification.
- [ ] Build and relevant tests pass.

### Near-term roadmap

1. Finish MaintenanceFlow single-column research section and shared navigation sizing.
2. Verify AffirmaJourney contextual inspector against original usability tasks.
3. Refine homepage project previews with distinct, concise value propositions.
4. Add verified project screenshots, contribution details and approved outcomes.
5. Resolve professional link placeholders and conduct another usability round.

---

**Cursor instruction:** Read this document before changing the portfolio. Treat it as the default design baseline. If a new request intentionally conflicts with it, follow the new request and update the affected design rule; otherwise preserve it.

