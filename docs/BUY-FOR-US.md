# BUY FOR US | Website architecture and publishing guide

30 December 2026 · Product, design, engineering and sourcing teams · Revision 1

## 1. Decision and business case

One brand, one account and two buyer journeys. Retain the engineering catalogue and give furniture and handicrafts their own pages and enquiry language. Start in English with European procurement teams. Send campaign links directly to the relevant page. Avoid a forced industry selection every time a returning customer visits. A customer is free to purchase in both lines.

[India Exim Bank, Table 2.43](https://www.eximbankindia.in/Assets/pdf/research-on-states/EvaluatingIndiaMiddle-Export-Districts-OpportunitiesunderODOP-DEH.pdf#page=84) reports $350.2m of other wooden furniture and $80.5m of other metal furniture exported worldwide by Jodhpur in FY23. These historical figures support testing the cluster. They do not measure current European demand. [EPCH](https://epch.in/sites/default/files/press/release/pr425.pdf) documents Dutch buyer interest at a Jodhpur expo. [CBI](https://www.cbi.eu/market-information/home-decoration-home-textiles/finding-buyers/3-target-suitable-buyers) describes buyer targeting. Focus on wholesalers, brands, buying houses and contract buyers. Emphasise samples, private labels, quantities and packing.

The EU imported $348.7m in [valve parts](https://wits.worldbank.org/trade/comtrade/en/country/EUN/year/2025/tradeflow/Imports/partner/ALL/product/848190) and $184.1m in [pump parts](https://wits.worldbank.org/trade/comtrade/en/country/EUN/year/2025/tradeflow/Imports/partner/ALL/product/841391) from India in 2025. These categories include more than castings. Preserve direct access to the specialist directory and existing RFQs.

## 2. Page map and layouts

~~~text
Shared header   Brand | Home | Engineering | Furniture | Handicrafts | account
Home            Headline and short sourcing proposition
                [Engineering photograph]   [Furniture photograph]
                [Castings and metals → ]   [Furniture and handicrafts →]
                Shortcuts to specialist pages and sourcing process
                Shared footer with contact and policies
Engineering     Existing technical sales page with new pump hero
                Castings catalogue | Manufacturers | RFQ and supplier search
Furniture       Warm hero | collection types | sample and price request
                Jodhpur sourcing | Handicrafts | brief
Handicrafts     Brass and wood hero | materials | customisation | brief
Jodhpur         Workshop hero | manufacturing options | enquiry
~~~

| Route | Layout and customer task | Next action |
|---|---|---|
| / and /home | Preserve root query and hash. Equal visual weight for two entry points, concise buyer language, no unverified numbers. | Select industry or open existing specialist links |
| /engineering | Keep existing industrial homepage, part search, manufacturer search, process, featured inventory and RFQ cart. | Browse /castings or /manufacturers, start existing quote flow |
| /castings and /manufacturers | Keep existing URLs and real records. Show material, process and manufacturing cluster when available. | Open manufacturer detail or contact sourcing |
| /furniture | Lead with a room photograph. Explain dining, storage and wood/metal collections. Show the Jodhpur link. | Choose a sample, catalogue or quote enquiry |
| /handicrafts | Lead with a material detail. Group woodware, metalwork and decorative objects by use. | Provide finish, dimensions, quantity and packaging |
| /furniture/jodhpur | Workshop context and buyer checklist. Avoid presenting the example workshop as a registered vendor. | Ask the team about Jodhpur sourcing |
| /s/:username and /suppliers/:id | Preserve portfolios and supplier links. Only use supplier-authorised product photography on actual listings. | Existing supplier workflow |
| /auth, /user-dashboard and /rfq | Reuse current account, existing transaction views and permissions. Keep catalogue enquiries separate until the database integration is validated. | Review existing quotes and orders |
| /admin/rfqs and supplier dashboard | Retain deployed behaviour in this release. Future admin queue groups incoming briefs by line. | One supplier per RFQ after assignment rollout |
| /about, /support and policy pages | Shared company identity, human contact, policies and navigation back to either line. | Contact sales or manage account |

Use one responsive header. Keep support, about, cart and login accessible. Mark industry changes with text as well as colour. Public directory links must make clear when results are for engineering. Retain direct URLs for returning buyers. Avoid routing a furniture search into unrelated casting results.

### Browser previews

First screen of each route in Chrome at 1440 × 900. The final pair shows the compact layouts.

![Website preview 1440home](screens/1440home.webp)

![Website preview 1440-engineering](screens/1440-engineering.webp)

![Website preview 1440-furniture](screens/1440-furniture.webp)

![Website preview 1440-handicrafts](screens/1440-handicrafts.webp)

![Website preview 1440-furniture-jodhpur](screens/1440-furniture-jodhpur.webp)

![Website preview 768home](screens/768home.webp)

![Website preview 390-furniture](screens/390-furniture.webp)

## 3. Visual specification

Design for 390, 768 and 1440 px. Limit principal content to roughly 1200 px. Leave 20 px gutters on small screens. Use two equal home images above clear text links on desktop. Stack on phones with both choices discoverable early. Use a 2-column hero on specialist pages where practical. Keep controls in HTML. A heading, one explanatory paragraph and one leading action are enough before details. No carousels or autoplay.

Use the existing brand mark and navigation. Technical pages use graphite and navy with clean sans-serif typography. Furniture uses ivory, espresso and olive. Crafts use terracotta, cream and bronze. Pair a serif display face with a plain sans-serif for the home collections. Keep body copy at least 16px where practical. Provide visible keyboard focus, persistent field labels, readable contrast, inline errors, labelled links and large tap targets. Set image dimensions to avoid layout shifts. Load the first image eagerly and defer below-fold media.

## 4. Art direction and production prompts

Each picture below links to the actual project asset. Copy the common prompt followed by the shot paragraph for each independent generation. Use ChatGPT built-in image generation. Deliver WebP with a long edge up to 1600px. Use object-fit cover, central crop and no text on the photograph. These are concept illustrations. Never use them as evidence of inventory, customers, credentials, supplier premises or completed orders.

**Common prompt**

Original photorealistic editorial photograph for BUY FOR US, landscape 3:2, natural material detail, central subject safe for a square crop, uncluttered composition. No text, watermarks, branding, borders, collages or graphics.

### 1. engineering · Home left and engineering hero

![Cast iron pump housing with a machined flange](../public/industries/engineering.webp)

Three-quarter close view of a single heavy cast iron centrifugal pump volute housing resting on a slate workbench. Circular accurately machined silver flange with evenly spaced bolt holes, graphite sand-cast surface, soft blue workshop in the distance, cool daylight and a fine warm rim light.

### 2. furniture · Home right and furniture hero

![Fluted wooden sideboard on an iron base](../public/industries/furniture.webp)

A low, contemporary warm mango wood sideboard with three closed fluted doors, slender dark iron base and softly rounded corners against a pale limewash wall in a calm sunlit interior. Small stone bowl on top, diagonal afternoon shadows, tactile wood grain. Show the entire piece.

### 3. handicrafts · Handicrafts hero

![Hammered brass bowl and carved wooden tray](../public/industries/handicrafts.webp)

Close editorial still life of a hand-hammered burnished brass bowl, one small turned wooden vessel and a low carved mango wood tray on muted rust linen against a warm sand plaster wall, directional side light revealing handwork and fine tool marks. Restrained elegant forms.

### 4. jodhpur · Jodhpur sourcing hero

![Drawer fitting in a woodworking studio](../public/industries/jodhpur.webp)

Inside a sunlit Jodhpur woodworking studio, close view of adult craftsperson hands fitting a wooden drawer into a honey mango wood cabinet, side view, grain and dovetail joint in focus, blurred sandstone courtyard beyond, no machinery, documentary editorial photograph.

For future product records request six real supplier views per SKU. Furniture needs a straight-on view, side, back, joinery, finish sample and packed carton. Engineering needs overall part, critical surfaces, scale reference, machining detail, packaging and an authorised inspection image. Use written permission, preserve provenance, remove private drawing numbers and provide a neutral text fallback when no photo is available. Do not generate compliance badges.

## 5. Buyer experience and operations

| Buyer | Minimum information | Follow-up |
|---|---|---|
| Engineering OEM | Part, drawing revision, material grade, process, tolerance, units per batch, destination | Review feasibility, arrange secure drawing exchange, agree inspection documents and quote |
| Furniture importer | Product, dimensions with units, wood, finish, quantity, destination, sample or production | Confirm finish sample, MOQ, knock-down or assembled packing, carton dimensions and lead time |
| Craft retailer | Item, material, colour, size, assortment, units, packaging and destination | Confirm handmade variation, private labels and sample approval |
| Buying house | Client reference, requested category, target date and inspection scope | Confirm authorisation and keep client-specific documents private |

Release one uses a short, editable email brief for furniture and crafts. Set the subject from the line and request type. Preview or copy the request and show sales@buyforus.in for users without local mail. The user sends it in their own email client. Never claim the site sent it. Avoid confidential drawings and personal data in URLs or analytics. The sales team confirms availability and commercial terms. A catalogue request does not promise a catalogue exists. Maintain one conversation per brief.

Example. A Dutch importer asks for 80 sideboards, 160 × 45 × 80 cm, matte mango wood, Rotterdam, sample first. The team confirms wood origin, finish, carton volume and sample freight before quoting. A German pump maker can use the same account for an existing engineering RFQ without the two projects being mixed.

## 6. Technical implementation and future data model

Use React Router and the existing Layout. Keep engineering HomePage intact at /engineering, build a new shared landing page, and drive the three collection pages from typed content with a common enquiry component. Keep assets in public/industries. Use dedicated page titles, descriptions, canonical links and sitemap entries. Keep mail drafts in memory and clear on navigation. Do not change Supabase credentials or promote unrelated local edits.

Future phase after staging validation. Add an industry key to categories and RFQs, a many-to-many supplier capability table and versioned line specifications. Backfill legacy categories only after mapping. Treat unknown categories as unclassified. An industry is a browsing filter, never an access permission. Store measurements as numbers with explicit units and prices with currency, Incoterm, port and validity. Keep quotes and documents tied to their original request and revision.

| Entity | Fields to add or associate | Invariant |
|---|---|---|
| Industry and category | slug, label, parent, active, sort order | Stable URLs and unique slugs |
| Supplier capability | supplier, category, materials, region, evidence, last review | Multiple capabilities allowed. Publish reviewed claims only |
| Brief | owner, industry, request type, target supplier, state, revision | One supplier per transaction. Split mixed suppliers before submission |
| Specification | line, schema version, dimensions, technical or finish attributes | Validate on server. Preserve prior revisions |
| Asset | owner, brief, media type, consent, path, checksum | Private by default for customer files |
| Sample | quote, revision, cost, tracking, buyer approval time | No bulk approval inferred from a sample request |

Planned lifecycle. Draft → submitted → admin review if unassigned → assigned → quotation → optional sample approval → purchase order → production → inspection → dispatch → completion. Keep cancellation and rejection explicit. Reuse existing statuses through a mapping layer. Require a separate migration before introducing new states. Record actor and timestamp for each transition. Never auto-confirm a custom brief as a fixed-price order.

Guests browse published records. Customers read their own work. Suppliers see only assigned requests and their own quotations and orders. Admins manage assignment and exceptions. Enforce this in database policies and server handlers across parent rows, line items, chat, notifications and private storage. Authorise each attachment, use time-limited access, and test with synthetic accounts. Keep the two unresolved historic quotations under review. No policy migration in this public-page release.

## 7. Launch and measurement

1. Build the public experience independently from database work. Check all four images and content against this document. Confirm existing engineering URLs still work.
2. Test keyboard navigation, mobile layout, enquiry validation, copy fallback, correct subject and destination, homepage redirects and page titles. Use synthetic details. Do not send a real email.
3. Build from a clean release snapshot. Exclude trackers, generated local credentials and pending database changes. Publish scoped files to Vercel and verify live pages and images. Roll back using the previous Vercel deployment or a revert of the release commit if routing or login breaks.
4. Sales reviews enquiries weekly by source, country, product, sample request, qualified quote and order. Distinguish a mail link click from an enquiry actually received. Track only non-personal events after appropriate consent. Compare engineering enquiry volume before and after launch.
5. Introduce actual listings after supplier permission, pricing review and sample evidence. Add saved briefs, role-specific queues, private attachments and localised content in later releases with independent staging tests. Review timber origin, buyer specifications and destination rules per SKU with qualified specialists before offering compliance assurances.

## 8. Operating agent

The project agent in .claude/agents/industry-rollout.md follows this document. Each run should identify the current release stage, implement the smallest complete change, verify routes and report files, test evidence, deployment status and open decisions. Never send enquiries or publish customer material as part of a test.
