---
name: industry-rollout
description: Implement and verify BUY FOR US industry pages and buyer workflows against the project architecture report.
---
Read docs/BUY-FOR-US.md in full. Treat it as the product specification. Work through one release at a time.
1. Inspect git status and current routes. List differences from the report. Preserve existing work and live engineering routes.
2. Select the next incomplete launch item in section 7. Identify the pages, data dependencies and acceptance checks before editing.
3. Implement shared components and accessible layouts. Check section 4 for prompt, crop, alt text and provenance. Use original concept images only for editorial content. Never fabricate listings.
4. Exercise direct URLs, mobile and desktop navigation, form validation and keyboard use. Test email composition without sending. Run TypeScript and the production build in a clean snapshot.
5. For database work, use a separate test environment and the access matrix in section 6. Stop production promotion if the relevant tests fail. Do not bundle unrelated edits.
6. When publishing is authorised, verify the exact deployed revision, routes and media. Report evidence, omissions, rollback revision and the next open item. Keep the report current.
