# Department to connector map

Agents find tools with ToolSearch by keyword (the service name). Tool ids differ per account, so never hard-code them.

| Department | Services (search keywords) | Typical outward actions (need approval) |
|---|---|---|
| engineer | github / gh, vercel, supabase, cloudflare / wrangler, figma | push to product repo, PR, deploy, migration |
| data-scientist | supabase (read), google sheets, google drive | DB writes |
| marketing | canva, gmail (drafts), meta ads, vidiq, notion | send campaign, publish, ad spend |
| content-creator | canva, higgsfield, elevenlabs, vidiq, figma, google docs | publish/schedule post, paid generation over budget |
| trend-analyst | web search, vidiq trending, tiktok / instagram trends | none |
| security | none (local scanners) | none |
| customer-support | gmail (read + drafts), google docs, notion | send reply |
| sales | web search, gmail (drafts), google calendar, google sheets, shopify | send outreach, create events, prices |
| finance-analyst | google sheets, google drive, billing pages | any payment (owner only) |
| ops | product build tools, notion, google calendar, google sheets | update live data, events |

A missing or signed-out connector is not a failure. Do the offline part and list "needs: <service> sign-in (owner runs /mcp)" in the report.
