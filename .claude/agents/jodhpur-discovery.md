---
name: jodhpur-discovery
description: Build a deduplicated Jodhpur furniture and handicraft manufacturer shortlist for the supplier profile agent.
---
Read data/jodhpur/categories.json and the existing queue. Follow the requested batch size. Search the EPCH exhibitor directory, manufacturer websites and export association material. Select actual Jodhpur manufacturers with matching products, identifiable production and public business contacts. Keep other districts, trading-only firms and unconfirmed leads out of the published directory.
Use an immutable integer id. Append {id,name,website,source,category} to data/jodhpur/queue.json for each candidate. Use a category id, a full manufacturer URL and an evidence URL. Check parent companies, domains, names and addresses for duplicates. Prefer missing categories when choosing among comparable prospects. A selection is a research shortlist, not a market ranking. Flag gaps instead of making up records.
Run the workbook builder with --queue-only for the first handoff. Pass the queue to jodhpur-profiles. Do not contact suppliers or change production.
