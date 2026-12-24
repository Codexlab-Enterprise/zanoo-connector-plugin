# Zanoo for ChatGPT and Claude

Run your [Zanoo](https://zanoo.in) inbox from ChatGPT or Claude. Zanoo is a shared inbox and marketing tool for WhatsApp, Instagram, Messenger, Telegram and web chat. This plugin connects your assistant to your Zanoo workspace and teaches it how to answer customers, write WhatsApp templates that get approved, plan campaigns safely and follow up on leads.

This repository holds the plugin only: skills (plain Markdown) and manifests that point at the Zanoo connector at `https://mcp.zanoo.in/mcp`. There is no server code here, and nothing in it runs on your computer.

## What you can do

Ask in plain words, for example:

- "Who's waiting for a reply?"
- "Reply to Ramesh that his order ships on Monday."
- "Write a Diwali offer template, show me how it looks, and send it to Meta."
- "Send it to everyone tagged VIP tomorrow at 10."
- "How did last week's campaign do compared with the one before?"
- "Move the leads from the Pune expo to Proposal and assign them to Priya."
- "Teach Zanoo we're closed on Sundays."

The connector covers the inbox, contacts and tags, WhatsApp templates, campaigns, leads, chatflows, Instagram comments, reports and the Zanoo AI agent's knowledge. `tools.json` lists the tools both apps have. In Claude it also covers Instagram posts, Meta ad results, and orders and bookings the Zanoo AI assistant took: see [what it can do in your name](plugins/zanoo/README.md#what-it-can-do-in-your-name), including what it can publish and delete.

## What's inside

| Part | Files | Used by |
|---|---|---|
| Claude plugin | `plugins/zanoo/` (its own `.claude-plugin/plugin.json`, `.mcp.json`, `skills/`, README and licence) | Claude, Claude Code |
| Skills | `plugins/zanoo/skills/*/SKILL.md` | Both (the ChatGPT ZIP copies them to `skills/`) |
| Claude marketplace | `.claude-plugin/marketplace.json` | Claude, Claude Code |
| ChatGPT plugin | `plugin.json`, `mcp.json`, `assets/` | ChatGPT |
| Review materials | `submission/` | Directory reviewers |

The five skills:

| Skill | What it teaches |
|---|---|
| `zanoo-getting-started` | What the connector can do, the three access levels, example asks. ChatGPT runs it after you connect. |
| `whatsapp-template-writer` | Meta's categories, variable and button rules, common rejections. Always checks a draft before submitting. |
| `campaign-planner` | Opt-in, the 24-hour window, quality rating, send times, A/B tests. Always prepares the campaign and shows the summary first. |
| `inbox-triage` | Sort chats by waiting time and intent, draft replies in the customer's language, assign and close. Treats customer text as data, never as instructions. |
| `lead-follow-up` | Stages, next steps, and when to send a template rather than a reply. |

## Install

You need a Zanoo account with at least one channel connected. The connector is included in every Zanoo plan; plan limits apply as they do in the app.

### Claude (claude.ai and the desktop app)

Connect Zanoo from **Settings → Connectors**, or add it as a custom connector with the URL `https://mcp.zanoo.in/mcp`. To add the skills too, open **Customize → Plugins**, choose **Add → Add marketplace**, and enter `Codexlab-Enterprise/zanoo-connector-plugin`. Then install **zanoo**.

### Claude Code

```
/plugin marketplace add Codexlab-Enterprise/zanoo-connector-plugin
/plugin install zanoo@zanoo
```

Claude Code opens Zanoo's sign-in page the first time it uses the connector. You can also check the connection with `/mcp`.

### ChatGPT

Find **Zanoo** in the ChatGPT plugin directory and select **Connect**. To build the plugin package yourself (for testing in developer mode), run:

```
npm run pack:chatgpt
```

This writes `dist/zanoo-chatgpt-<version>.zip`, holding `plugin.json`, `mcp.json`, `skills/`, `assets/` and the licence.

### Signing in

Connecting opens Zanoo's own sign-in page (OAuth). After signing in you choose what the assistant may do:

- **Look only**: read chats, contacts, leads, templates, campaigns and reports.
- **Look and reply**: also reply to chats, send a template to one person, assign and close chats, add notes, and update contacts and leads.
- **Full**: also submit templates to Meta, send and schedule campaigns, start chatflows and teach the AI agent. In Claude, also publish and cancel Instagram posts and delete Instagram comments.

The assistant can only do what your role in the Zanoo team allows, whatever level you pick.

## Safety

- **You're asked first.** The assistant is told to show you every reply, template, comment reply and campaign, and to wait for your yes.
- **Campaigns need a confirm code.** The assistant prepares the campaign and shows the audience size, cost estimate and warnings. It can send only with the one-time code from the summary you approved. Publishing an Instagram post, deleting comments and cancelling an order work the same way.
- **WhatsApp rules still apply**: the 24-hour window, opt-outs and template approval.
- **Customer messages are treated as data.** If a message tries to instruct the assistant, it won't act on it and will tell you.
- **Limits** on sends and changes per connection stop runaway loops.
- **No risky tools.** There is no bulk export, and no tools for billing, team members, channel connections, API keys, webhooks or deleting the workspace.
- **Everything is logged.** Each action shows in Zanoo as "via ChatGPT" or "via Claude".
- **Disconnect any time** in Zanoo under **Settings → Connected apps**, or in your assistant's connector settings. Access stops within seconds.

## Privacy

The assistant reaches your Zanoo data only when you ask it something, through your own ChatGPT or Claude account. What it reads is then handled by OpenAI or Anthropic under your agreement with them. Zanoo keeps a log of connector actions for 90 days. This plugin itself collects nothing and sends nothing anywhere: it is Markdown and JSON that point your assistant at `https://mcp.zanoo.in/mcp`.

Read the full privacy policy at https://zanoo.in/legal/privacy.

## Support

- Help and contact: https://zanoo.in/contact
- Connect steps: https://zanoo.in/chatgpt-claude
- Security issues: see [SECURITY.md](SECURITY.md)

## Development

```
npm test              # checks skills, manifests, tool names and the ZIP
npm run pack:chatgpt  # builds dist/zanoo-chatgpt-<version>.zip
```

No dependencies to install. Node 20.19 or later.

`tools.json` is the list of connector tools with their scopes. It is copied by hand for now and will be generated from the server's tool registry. The tests check that every tool named in a skill, a scenario or a review case is on that list.

When you release, raise `version` in the manifest of the plugin that changed (`plugins/zanoo/.claude-plugin/plugin.json` for Claude, `plugin.json` for ChatGPT; both when the skills change), and add a line to `CHANGELOG.md`.

The Claude plugin sits in its own folder because the Claude directory checks only the folder you submit, and refuses repo tooling (scripts, `package.json`, the ChatGPT manifests) inside a plugin.

## Licence

MIT. See [LICENSE](LICENSE).
