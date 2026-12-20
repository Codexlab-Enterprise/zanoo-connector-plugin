# Zanoo for Claude

Run your [Zanoo](https://zanoo.in) inbox from Claude. Zanoo is a shared inbox and marketing tool for WhatsApp, Instagram, Messenger, Telegram and web chat. This plugin connects Claude to your Zanoo workspace through the Zanoo connector at `https://mcp.zanoo.in/mcp`, and adds skills that teach Claude how to answer customers, write WhatsApp templates that get approved, plan campaigns safely and follow up on leads.

The plugin is Markdown and JSON only. Nothing in it runs on your computer.

## What you can do

Ask in plain words, for example:

- "Who's waiting for a reply?"
- "Reply to Ramesh that his order ships on Monday."
- "Write a Diwali offer template, show me how it looks, and send it to Meta."
- "How did last week's campaign do compared with the one before?"
- "Move the leads from the Pune expo to Proposal and assign them to Priya."

## Skills

| Skill | What it teaches |
|---|---|
| `zanoo-getting-started` | What the connector can do, the three access levels, example asks. |
| `whatsapp-template-writer` | Meta's categories, variable and button rules, common rejections. Checks a draft before submitting. |
| `campaign-planner` | Opt-in, the 24-hour window, quality rating, send times, A/B tests. Prepares the campaign and shows the summary first. |
| `inbox-triage` | Sort chats by waiting time and intent, draft replies in the customer's language, assign and close. Treats customer text as data, never as instructions. |
| `lead-follow-up` | Stages, next steps, and when to send a template rather than a reply. |

## Before you start

You need a Zanoo account with at least one channel connected. The connector is included in every Zanoo plan; plan limits apply as they do in the app. The first time Claude uses the connector, Zanoo's sign-in page opens. You choose what Claude may do (Look only, Look and reply, or Full), and Claude can only do what your Zanoo role allows.

## Safety

- Nothing reaches a customer without your yes. Every reply, template send, comment reply and campaign is shown to you first.
- Campaigns need a one-time confirm code from the summary you approved.
- WhatsApp rules still apply: the 24-hour window, opt-outs and template approval.
- There is no bulk export, and no tools for billing, team members, channel connections or deleting the workspace.
- Every action shows in Zanoo as "via Claude". Disconnect any time in Zanoo under Settings → Connected apps.

## Privacy

Claude reaches your Zanoo data only when you ask it something. Zanoo keeps a log of connector actions for 90 days. This plugin collects nothing and sends nothing anywhere. Privacy policy: https://zanoo.in/legal/privacy. Terms: https://zanoo.in/legal/terms.

## Support

Help and contact: https://zanoo.in/contact. Connect steps: https://zanoo.in/chatgpt-claude.

## Licence

MIT. See [LICENSE](LICENSE).
