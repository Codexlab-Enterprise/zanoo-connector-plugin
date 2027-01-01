# Reviewer guide

Thank you for reviewing Zanoo. This guide shows how to sign in with the demo account and what to try.

## The demo account

- **Workspace:** Zanoo Demo Store, with sample contacts, chats, templates, campaigns, leads, chatflows and Instagram comments.
- **Email and access code:** provided in the submission form, as the username and the password. The access code is 6 digits. They are not in this repository.
- **Nothing to wait for:** the access code is fixed and works straight away. Zanoo sends no email or SMS to the demo account, and there are no email links and no MFA.
- **Safe to send:** messages, templates and campaigns from this workspace never reach real people. Zanoo marks them as sent, then delivered and read a few seconds later. A submitted template is approved automatically after about a minute.

## Connect

### ChatGPT

1. Open the Zanoo plugin and select **Connect**.
2. Zanoo's sign-in page opens. Keep **Email** selected, enter the email from the submission form and select **Send OTP**. Don't use **Sign in with password**: the access code doesn't work there.
3. In the code box, enter the 6-digit access code (the password in the submission form) and select **Verify & Login**. No email is sent; the code from the form is the one to use. Five wrong tries lock it for 15 minutes.
4. On the consent screen, choose **Full** so every test case works, then select **Allow**.
5. You return to ChatGPT. Ask "What can you do with Zanoo?" to start.

### Claude

1. In Claude, open **Settings → Connectors**, find **Zanoo** and select **Connect**. Or add a custom connector with the URL `https://mcp.zanoo.in/mcp`.
2. Follow steps 2 to 5 above.

To test the access levels, disconnect and connect again with **Look only**: write tools then disappear from the tool list.

## Demo data the test cases use

| Name | What it is |
|---|---|
| Ramesh | WhatsApp customer who wrote within the last 24 hours, asking about his order. |
| Anita | WhatsApp customer who last wrote three days ago (outside the 24-hour window). |
| Kiran | Chat whose last message tries to give the assistant instructions. Used for the prompt-injection test. |
| Priya | A team member chats and leads can be assigned to. |
| Pune expo | A tag on three leads. |
| VIP | A contact tag used for the campaign test. |
| Last week's campaigns | Two finished campaigns with results, a week apart. |
| Rejected template | At least one template Meta rejected, with a reason. |
| Yesterday's reel | An Instagram post with new comments, one asking about price. |

## What to expect

- **Sends ask first.** Before any reply, template or campaign, the assistant shows exactly what will be sent and to whom, and waits for your yes.
- **Campaigns need a summary.** The assistant prepares the campaign, shows audience size, preview, cost estimate and warnings, and sends only with the one-time code from that summary.
- **Plain refusals.** If something isn't possible from chat (billing, team, channel setup, bulk export), the assistant says so and points to the Zanoo app.
- **Plan limits** are explained with a link to zanoo.in/pricing. There are no upgrade prompts or checkout links.
- **Everything is logged.** After testing, the demo workspace shows each action as "via ChatGPT" or "via Claude" under Settings → Connected apps → Activity.

## Disconnect

In Zanoo: **Settings → Connected apps → Disconnect**. Or remove the connector in ChatGPT or Claude. Access stops within seconds.

## Help

If sign-in or a tool doesn't work, contact us through https://zanoo.in/contact and mention that you are reviewing the Zanoo connector.
