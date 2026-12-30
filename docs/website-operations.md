# BUY FOR US website operations

30 December 2026 · Current implementation. BUY-FOR-US.html documents the earlier launch concept.

## Where a buyer starts

- /home presents the three sourcing categories. Keep existing campaign URLs /engineering, /furniture, /handicrafts and /furniture/jodhpur.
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

Public pages use a dark green wordmark, ivory backgrounds, clay highlights and a serif display face. Keep account and order screens compact. Use shared Header, Footer and WorkspaceNav. Customer and supplier tabs accept a tab query parameter. Open /user-dashboard?tab=orders or /supplier-dashboard?tab=products to link directly.

Check desktop, tablet and narrow mobile layouts. Exercise the navigation drawer, dropdowns, email copy fallback, sign-in return, selection of buyer and supplier, international phone inputs, empty catalogues, approved products, unavailable stock and manufacturer links. Test actual sign-up, RFQs and orders with dedicated test accounts before taking real orders. No database or policy changes were made by this redesign.

The homepage still life is an illustration, not inventory. Built-in ChatGPT image generation prompt for public/industries/materials.webp follows.

> Photorealistic luxury industrial design editorial photograph for a high-end B2B sourcing website. Landscape 3:2. Studio still life on warm ivory stone with warm neutral plaster background, afternoon sunlight from upper left and striking diagonal cast shadows. A cropped beautifully made architectural vertical fluted honey mango wood cabinet rising at right back, a burnished brass handcrafted wide low hammered bowl on a small chunky mango wood block at upper left, and in front a heavy dark cast metal engineering pump housing with a bright machined steel flange, precise bolt holes and compelling circular shape. Three objects arranged as one close, balanced still-life composition on different levels, beautifully tactile material contrasts. Sophisticated, pared back, bold, asymmetry, premium medium-format analog photography, no foliage, no people, no lettering or watermark or graphics. Keep enough breathing room to crop to 5:4.
