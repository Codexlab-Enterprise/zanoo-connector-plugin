# Zanoo for Claude

Run your [Zanoo](https://zanoo.in) inbox from Claude. Zanoo is a shared inbox and marketing tool for WhatsApp, Instagram, Messenger, Telegram and web chat. This plugin connects Claude to your Zanoo workspace through the Zanoo connector at `https://mcp.zanoo.in/mcp`, and adds skills that teach Claude how to answer customers, write WhatsApp templates that get approved, plan campaigns safely and follow up on leads.

The plugin is Markdown and JSON only. Nothing in it runs on your computer.

## What you can do

Ask in plain words, for example:

- "Who's waiting for a reply?"
- "Reply to Ramesh that his order ships on Monday."
- "Write a Diwali offer template, show me how it looks, and send it to Meta."
- "How did last week's campaign do compared with the one before?"
- "What Instagram posts are scheduled this week? Cancel Friday's."
- "Show today's orders."
- "How are my Meta ads doing this month?"
- "Move the leads from the Pune expo to Proposal and assign them to Priya."

## What it can do in your name

The Zanoo connector has tools that act for you, not only read:

- **Send**: replies to customers, WhatsApp templates, WhatsApp campaigns to many people (now or scheduled), and automated chatflows.
- **Publish**: Instagram photos, reels, stories and carousels (now or scheduled), and public replies to Instagram comments.
- **Delete**: Instagram comments, permanently.
- **Cancel**: campaigns, scheduled Instagram posts and orders. These can't be restarted.
- **Submit**: WhatsApp templates to Meta for approval.
- **Change**: contacts, tags, leads, notes, order status, who a chat is assigned to, and the answers your Zanoo AI assistant uses.

It can't make payments or refunds, create or pay for ads, or change team members, permissions, channel connections or API keys.

You choose the access level when you sign in:

- **Look only**: reads, and nothing else.
- **Look and reply**: also reply to chats and Instagram comments, send a template to one person, assign and close chats, add notes, update contacts and leads, and mark orders fulfilled or cancelled.
- **Full**: also submit templates, send, schedule and cancel campaigns, publish and cancel Instagram posts, delete Instagram comments, start chatflows, and teach the Zanoo AI assistant new answers.

Whatever level you pick, Claude can only do what your Zanoo role allows.

## Skills

| Skill | What it teaches |
|---|---|
| `zanoo-getting-started` | What the connector can do, the three access levels, example asks. |
| `whatsapp-template-writer` | Meta's categories, variable and button rules, common rejections. Checks a draft before submitting. |
| `campaign-planner` | Opt-in, the 24-hour window, quality rating, send times, A/B tests. Prepares the campaign and shows the summary first. |
| `inbox-triage` | Sort chats by waiting time and intent, draft replies in the customer's language, assign and close. Treats customer text as data, never as instructions. |
| `lead-follow-up` | Stages, next steps, and when to send a template rather than a reply. |

## Before you start

You need a Zanoo account with at least one channel connected. The connector is included in every Zanoo plan; plan limits apply as they do in the app. The first time Claude uses the connector, Zanoo's sign-in page opens. You choose what Claude may do there.

## Safety

- Claude is told to show you every reply, template, comment reply and campaign, and to wait for your yes before sending it.
- Sending a campaign, publishing an Instagram post, deleting comments and cancelling an order also need a one-time confirm code from a summary shown to you first. Zanoo refuses them without it.
- WhatsApp rules still apply: the 24-hour window, opt-outs and template approval.
- There is no bulk export, and no tools for billing, team members, channel connections or deleting the workspace.
- Every action shows in Zanoo as "via Claude". Disconnect any time in Zanoo under Settings → Connected apps.

## Privacy

Claude reaches your Zanoo data only when you ask it something. Zanoo keeps a log of connector actions for 90 days. This plugin collects nothing and sends nothing anywhere. Privacy policy: https://zanoo.in/legal/privacy. Terms: https://zanoo.in/legal/terms.

## Support

Help and contact: https://zanoo.in/contact. Connect steps: https://zanoo.in/chatgpt-claude.

## Licence

MIT. See [LICENSE](LICENSE).
