# Submission checklist

Tick each line before submitting. Both portals change often: re-read their pages just before you submit (links at the end).

## Before either submission

- [ ] The connector is live at `https://mcp.zanoo.in/mcp`, and sign-in works from ChatGPT (developer mode), Claude (custom connector) and Claude Code.
- [ ] Every tool has a title and explicit read-only, destructive and open-world hints. Tools that reach a customer are destructive and open-world.
- [ ] Tool errors tell the user what to do; there are no bare server errors.
- [ ] Privacy policy at https://zanoo.in/legal/privacy has the "AI assistants (ChatGPT, Claude)" section: what the connector reads and writes, that data goes to OpenAI or Anthropic only when the user asks, the 90-day activity log, how to disconnect, no data sale.
- [ ] Terms at https://zanoo.in/legal/terms have the connector clause.
- [ ] The docs page https://zanoo.in/chatgpt-claude is live, with connect steps for both apps.
- [ ] Support page https://zanoo.in/contact is live.
- [ ] Demo workspace "Zanoo Demo Store" is seeded with the data in the reviewer guide, and sends from it go to the sandbox.
- [ ] The reviewer account signs in on the normal sign-in page with its email and the fixed access code (`REVIEW_LOGIN_CODE` on Chatbot-auth): no email or SMS is sent, no MFA. The email is in `REVIEW_LOGIN_EMAILS`. The code is exactly 6 digits and not an easy one such as 123456; the auth service ignores any other.
- [ ] All 30 scenarios in `scenarios.json` pass in both ChatGPT and Claude, including the negatives.
- [ ] `npm test` passes.

## ChatGPT (platform.openai.com → Plugins)

- [ ] Organisation verified (individual or business). The submitter is an owner or has Apps Management Write.
- [ ] `npm run pack:chatgpt` → upload `dist/zanoo-chatgpt-<version>.zip`.
- [ ] Metadata and skills checks: no issues. Fix in the repo and upload a new ZIP if there are any.
- [ ] **Domain check:** the portal shows a challenge token. Set it on the MCP service so `https://mcp.zanoo.in/.well-known/openai-apps-challenge` returns exactly the token as plain text, then verify in the portal.
- [ ] Connect the server: OAuth, client mode CIMD, as in `mcp.json`. Sign in once with the reviewer account. The tool scan finishes with no issues.
- [ ] **Review details:** enter the reviewer email, the access code, login URL (https://app.zanoo.in) and sign-in notes from the reviewer guide (say plainly that the code is fixed, works at once and no email is sent). Never put them in the ZIP. Then sign in at https://app.zanoo.in in a private window with the email and code copied from the form itself: a wrong code there got version 0.1.0 sent back ("Invalid OTP").
- [ ] The 5 positive and 3 negative test cases are imported from the ZIP (`openai-test-cases.json`). Run each one with the reviewer account first.
- [x] Demo video recorded per `demo-video.md`; its link is in `plugin.json` (`review.demo_recording_url`) and the ZIP rebuilt.
- [ ] Country availability set to every country where Zanoo is sold.
- [ ] Screenshots, if the dashboard asks for them: PNG, cropped to the answer.
- [ ] No prices, upgrade prompts or checkout links anywhere in the listing or the tool answers.

## Claude (claude.ai/directory/manage)

Two submissions from the same organisation: the MCP connector, then the plugin bundle, then pair them.

### MCP connector

- [ ] Paid Claude plan; on Team or Enterprise, an Owner (or someone with the Directory permission) submits.
- [ ] Connection: `https://mcp.zanoo.in/mcp` (one URL for everyone).
- [ ] Tools step: no tool flagged for a missing title or hint.
- [ ] Listing: text from `listing.md`, icon `assets/logo.png`, docs, privacy and support links, slug "zanoo" (permanent).
- [ ] Authentication: required; OAuth; no client secret to hand over (Claude uses its client ID metadata document).
- [ ] Data handling: our own API; no health data; no sponsored content.
- [ ] Test & launch: every tool run as a custom connector in Claude. No credentials in the portal. If Anthropic asks for Verified review, they email for test access; reply with the reviewer account privately.
- [ ] All seven compliance acknowledgements.
- [ ] Screenshots only when in-chat screens ship: 3–5 PNGs, at least 1,000 px wide, cropped to the answer, with a prompt for each.

### Plugin bundle

- [ ] The GitHub repository is public, and the default branch holds this release.
- [ ] `claude plugin validate plugins/zanoo` passes with no directory problems.
- [ ] Portal → Submit new → Plugin bundle → repository, plugin path `plugins/zanoo` → **Validate**: no blocking findings.
- [ ] Raise `version` in `plugins/zanoo/.claude-plugin/plugin.json` and `plugin.json` for every release, and add a CHANGELOG entry.
- [ ] After both are listed, pair the plugin with the connector.

## Sources

- OpenAI: https://developers.openai.com/plugins/build/plugins · https://developers.openai.com/plugins/deploy/submission · https://developers.openai.com/plugins/build/skills
- Anthropic: https://claude.com/docs/directory/publish · https://claude.com/docs/plugins/pre-submission-checklist · https://claude.com/docs/connectors/building/submission · https://code.claude.com/docs/en/plugins-reference
