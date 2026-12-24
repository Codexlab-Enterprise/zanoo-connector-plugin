# Listing text

Text for the ChatGPT plugin directory and the Claude directory. No prices anywhere: ChatGPT doesn't allow them, and plans change. The ChatGPT text also lives in `plugin.json`; if you change one, change the other (the tests check the limits, not the wording).

## ChatGPT plugin directory

| Field | Limit | Text |
|---|---|---|
| Display name | 30 | Zanoo |
| Short description | 30 | WhatsApp & Instagram inbox |
| Developer name | 80 | Codexlab (the directory shows the verified developer identity) |
| Category | from the dashboard | Communication (the review check asked for a more specific category than Productivity) |
| Website | | https://zanoo.in |
| Support | | https://zanoo.in/contact |
| Privacy policy | | https://zanoo.in/legal/privacy |
| Terms of service | | https://zanoo.in/legal/terms |
| Starter prompts | 3 × 128 | Who is waiting for a reply? · Draft a WhatsApp template for a festive offer · How did last week's campaign do? |
| Countries | | Every country where Zanoo is sold. Set in the dashboard. |

**Long description** (up to 4,000 characters): the `longDescription` in `plugin.json`, repeated here.

> Zanoo is a shared inbox and marketing tool for WhatsApp, Instagram, Messenger, Telegram and web chat. Connect your Zanoo account to run it by asking in plain words.
>
> What you can do:
> - See who is waiting for a reply, read a chat, and search messages.
> - Reply to customers, or send an approved WhatsApp template to one person. Every message is shown to you first and goes only after you say yes.
> - Assign and close chats, and add internal notes.
> - Find, create and update contacts, and add or remove tags.
> - Write WhatsApp templates, check them against Meta's rules before you submit, and track approval.
> - Prepare campaigns with the audience size, cost estimate and warnings, then send or schedule them only after you confirm.
> - Move leads through your pipeline, log calls and meetings, and add notes.
> - Read reports on the inbox, campaigns, leads and the Zanoo AI agent, and teach the AI agent new answers.
>
> Who it is for: business owners, support agents, marketers and managers who already use Zanoo.
>
> How it keeps you in control:
> - When you connect, you choose Look only, Look and reply, or Full. You can do only what your Zanoo role allows.
> - WhatsApp rules still apply: the 24-hour window, opt-outs and template approval.
> - Every action shows in Zanoo as done via ChatGPT, and you can disconnect at any time in Zanoo under Settings, Connected apps.
>
> Limitations: you need a Zanoo account with at least one channel connected. Billing, team members, channel connections, API keys and bulk export stay in the Zanoo app. Some features depend on your Zanoo plan.

## Claude directory: MCP connector

| Field | Limit | Text |
|---|---|---|
| Server URL | | https://mcp.zanoo.in/mcp |
| Server name | 100 | Zanoo |
| One-liner | 200 | Reply to customers, send WhatsApp campaigns, publish Instagram posts, delete comments and manage leads and orders in your Zanoo workspace. |
| Categories | 1–5 | Business, Productivity, Communication (whichever of these the portal offers) |
| Documentation | | https://zanoo.in/chatgpt-claude |
| Privacy policy | | https://zanoo.in/legal/privacy |
| Support contact | | https://zanoo.in/contact |
| Icon | | `assets/logo.png` (1024 × 1024) |
| Use cases | | Answer and organise customer chats; write WhatsApp templates; plan and send campaigns; follow up on leads; read reports. |
| Before connecting | | A Zanoo account (any plan) with at least one channel connected. Some tools need a plan that includes them. |
| Reads or writes | | Both. Writes need the Look and reply or Full level, chosen at sign-in. |
| Authentication | | OAuth 2.1, required. Sign in with Zanoo; Claude registers with its client ID metadata document. No client secret. |
| Data handling | | Our own API (Zanoo). No personal health data. No sponsored content. |

**Description** (up to 2,000 characters). The directory refuses a listing that doesn't say what its tools can send, publish and delete:

> Zanoo is a shared inbox and marketing tool for WhatsApp, Instagram, Messenger, Telegram and web chat. This connector lets you run your Zanoo workspace from Claude.
>
> What it can read: chats, contacts, leads, templates, campaigns, Instagram posts and comments, Meta ad results, orders and bookings taken by your Zanoo AI assistant, and reports.
>
> What it can do in your name:
> - Send: replies to customers, WhatsApp templates, WhatsApp campaigns to many people (now or scheduled), and automated chatflows.
> - Publish: Instagram photos, reels, stories and carousels (now or scheduled), and public replies to Instagram comments.
> - Delete: Instagram comments, permanently.
> - Cancel: campaigns, scheduled Instagram posts and orders. These can't be restarted.
> - Submit: WhatsApp templates to Meta for approval.
> - Change: contacts, tags, leads, notes, order status, who a chat is assigned to, and the answers your Zanoo AI assistant uses.
>
> What it can't do: make payments or refunds, create or pay for ads, or change team members, permissions, channel connections or API keys.
>
> You stay in control. When you connect, you choose Look only, Look and reply, or Full. Publishing, deleting comments, campaigns, templates and chatflows need Full. Claude can only do what your Zanoo role allows. Sending a campaign, publishing an Instagram post, deleting comments and cancelling an order also need a one-time code from a summary shown to you first. WhatsApp's own rules still apply: the 24-hour window, opt-outs and template approval. Every action is logged in Zanoo, and you can disconnect at any time from Settings, Connected apps.
>
> You need a Zanoo account with at least one channel connected. Some features depend on your Zanoo plan.

## Claude directory: plugin bundle

| Field | Text |
|---|---|
| Repository | https://github.com/Codexlab-Enterprise/zanoo-connector-plugin (public before listing) |
| Plugin folder | `plugins/zanoo` |
| Name | zanoo |
| Listing description | the README (the directory shows it) |
| Pair with | the Zanoo MCP connector above (same organisation) |
