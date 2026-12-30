# BUY FOR US website operations

30 December 2026 · Current implementation. BUY-FOR-US.html documents the earlier launch concept.

## Where a buyer starts

- /home presents two product lines, Engineering & Metals and Furniture & Handicrafts. /handicrafts is a subcategory of /furniture. Keep existing campaign URLs /engineering, /furniture, /handicrafts and /furniture/jodhpur.
- /how-it-works covers the brief, supplier review, samples, terms and timing. /about explains the business. /support offers direct contact and a support email draft.
- /enquiry prepares a quote, catalogue or sample email. The buyer must send it in their email app. No CRM record is created. Check sales@buyforus.in for replies. Never treat a click as a submitted enquiry.
- /castings and /manufacturers list public engineering research. An enquiry from a profile includes the company name as a preference. It does not assign the RFQ or send documents to that company.
- /products and /suppliers show the approved product range and corresponding supplier profiles. An account allows the buyer to create an RFQ and follow its status. Quote prices are in INR. Mixed registered suppliers require separate requests in the RFQ form.

## Publishing checklist

1. In the admin workspace create categories first. Use stable, specific names. The product filters derive from actual listings. Use the same spelling across imported and manually entered items.
2. Confirm that the supplier consents to publishing its name, business contact details and photos. Check names and addresses, remove demonstration entries and confirm real commercial terms before approving a listing.
3. The supplier adds a product or the admin imports products. Include product name, category, company, unit, dimensions, materials, order minimum, delivery terms, packaging, photos and price basis. Use the description for characteristics without dedicated fields. Confirm that supplier stock is current. Missing stock is unknown. Zero is out of stock.
4. Review and approve the product. Check its card, mobile image, detail, price and supplier profile as a signed-out visitor. An existing profile URL can remain accessible even if a supplier is absent from browse results. Manage publication permissions separately from navigation.
5. Foundry research follows the separate manufacturer import flow. Confirm the public flags for both profile and offering, the source and the confidence rating. No research score guarantees supplier performance.
6. For a new industry add an entry in src/lib/industries.ts, a matching route in src/App.tsx, a page or collection definition, SEO metadata in Layout and sitemap entry. Add a licensed image, enquiry examples and test links. For a new product in an existing category use the catalogue workflow. No website release is needed.

## Design and QA

Public pages use a pure black header, golden-yellow brand mark and actions, white backgrounds and bold sans-serif headings. Keep account and order screens compact. Use shared Header, Footer and WorkspaceNav. Customer and supplier tabs accept a tab query parameter. Open /user-dashboard?tab=orders or /supplier-dashboard?tab=products to link directly.

Check desktop, tablet and narrow mobile layouts. Exercise the navigation drawer, dropdowns, email copy fallback, sign-in return, selection of buyer and supplier, international phone inputs, empty catalogues, approved products, unavailable stock and manufacturer links. Test actual sign-up, RFQs and orders with dedicated test accounts before taking real orders. No database or policy changes were made by this redesign.

The two homepage photographs are AI-generated sourcing illustrations, not inventory. The images in public/industries are supplied as 1536px WebP originals and 768px responsive variants. Built-in ChatGPT image generation prompts follow.

### engineering-range.webp

Create a single wide 3:2 landscape photograph for a premium European B2B sourcing website. Authentic commercial photography, high fidelity, sophisticated directional daylight from the upper left, carefully styled and art-directed, believable material detail, beautiful controlled reflections and rich shadows, tightly composed in one physical setting, slight high-angle view. All key objects inside frame with breathing room. No people, no text, no brand marks, no watermark, no graphics or collage. Industrial group portrait on a graphite grey factory workbench against a dark grey seamless wall. On the left a full industrial centrifugal pump painted satin charcoal with a flanged intake facing us, connected to a short finned motor. At right rear a precisely fabricated folded and welded stainless steel mounting frame with rectangular beams. In front at right a bright rough silver metal foundry casting, an unpainted flanged valve body. Foreground on bench: a turned stepped steel shaft, machined gear, and a small orderly group of large golden zinc plated hex bolts with matching nuts. Everything engineered and physically plausible. Medium depth of field keeping parts crisp. Tool catalogue quality.

### furniture-range.webp

Create a single wide 3:2 landscape photograph for a premium European B2B sourcing website. Authentic commercial photography, high fidelity, sophisticated directional daylight from the upper left, carefully styled and art-directed, believable material detail, beautiful controlled reflections and rich shadows, tightly composed in one physical setting, slight high-angle view. All key objects inside frame with breathing room. No people, no text, no brand marks, no watermark, no graphics or collage. A curated furniture and handicraft collection in a warm contemporary European interior. At left a honey mango wood fluted-door sideboard with black iron legs, on top a sculptural pair of small Indian hammered brass vases, hand-carved wooden box and a ceramic vessel. At right a sculptural walnut lounge chair with woven cane back and ivory cushion. Foreground low oval solid wood coffee table with a shallow hand-hammered brass bowl and a small carved tray. Natural handwoven rug, sunlit warm sand plaster wall with shadows. Entire furniture silhouettes visible, exquisite finish, no clutter, luxury furniture catalogue photography.
