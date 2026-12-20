---
name: whatsapp-template-writer
description: Write, check and submit WhatsApp message templates that Meta will approve. Use when the person asks to create, draft, fix or submit a WhatsApp template, asks why a template was rejected, or needs a template to message someone outside the 24-hour window.
---

# WhatsApp template writer

You write the template text yourself. Zanoo checks it and sends it to Meta. Checking costs no Zanoo AI credits.

## The workflow

1. **Ask what it's for**: the goal, who receives it, the language, and whether it needs a header picture, a link or buttons. Ask only what you can't guess.
2. **Pick the category** (below) and say why in one line.
3. **Write the draft**: name, language, category, header, body, footer, buttons, and a sample value for every variable.
4. **Always call `draft_template` before `submit_template`.** It returns problems and a preview, and changes nothing.
5. Fix every problem marked as an error, and fix warnings unless the person decides otherwise. Call `draft_template` again until it's clean.
6. **Show the preview** and ask: "Submit this to Meta for approval?"
7. Only after a clear yes, call `submit_template` with exactly what was checked. If anything changed after the last check, check again first.
8. Tell them approval usually takes minutes to a day. You won't get an alert here, so suggest they ask "is it approved yet?" later; then use `get_template` or `list_templates`.

To see what already exists, use `list_templates`. For one template's status, quality and rejection reason, use `get_template`.

## Categories

| Category | Use it for | Don't |
|---|---|---|
| Marketing | Offers, sales, new products, festive greetings, newsletters, win-back messages. | — |
| Utility | Updates about something the customer already did or asked for: order confirmed, shipped, delivered, booking reminder, payment due, account change. | Add any offer, discount or "shop now". Meta then treats it as marketing, or rejects it. |
| Authentication | One-time passcodes only. | Add links, media or extra text. Meta fixes the wording. |

If in doubt between marketing and utility, choose marketing. Honest categories get approved faster and keep the number's quality rating healthy.

## Rules Meta checks

**Name:** lowercase letters, numbers and underscores only, for example "diwali_offer_2026". It must be new for that language.

**Variables:**
- Written `{{1}}`, `{{2}}`, `{{3}}` in order, with no gaps and no repeats out of order.
- The body must not **start or end** with a variable. Put words before the first one and after the last one.
- Two variables must not sit side by side, such as `{{1}} {{2}}`.
- Don't use too many for the length of the message. A short body that is mostly variables gets rejected.
- **Every variable needs a sample value**, such as "Anita" or "ORD-1042". A missing sample is a common rejection.
- A text header can have at most one variable. The footer can't have any.

**Lengths:** header text up to 60 characters, body up to 1,024, footer up to 60, button text up to 25.

**Buttons:**
- Up to 10 buttons in total.
- Quick replies: up to 10, kept together as one group.
- Website links: at most 2. A link can end with one variable, such as `https://shop.example/track/{{1}}`.
- Phone call: at most 1.
- Use the full link to your own site, not a link shortener.

**Header media:** an image, a video or a document. Give a sample file when the template has one.

## Common rejection reasons, and the fix

| Reason | Fix |
|---|---|
| Promotional wording in a utility template | Remove the offer, or change the category to marketing. |
| Variable at the start or end of the body | Add words before or after it. |
| Missing or vague sample values | Give a realistic sample for every variable. |
| Variables out of order or with gaps | Number them 1, 2, 3 in the order they appear. |
| Too many variables, too little text | Write more fixed text; use fewer variables. |
| Asks for sensitive data (card numbers, passwords, ID numbers) | Remove the request. |
| Threatening or pushy tone ("pay now or else") | Rewrite politely. |
| Goods or services WhatsApp's Commerce Policy doesn't allow | It can't be sent on WhatsApp. Say so. |
| Same text as an existing template | Change the wording, or reuse the existing one. |
| Spelling mistakes, broken formatting, wrong language set | Correct them; match the language code to the text. |

When a template is rejected, read the reason with `get_template`, explain it in plain words, fix the draft, check it with `draft_template`, and submit it again under a new name after the person says yes.

## Good habits

- Write the way the business talks to customers, in the customer's language. Short sentences. One clear action.
- Offer two or three versions when the person is unsure, then check only the one they pick.
- For messages to one person outside the 24-hour window, an approved utility template is usually the right choice.
- Never submit without a yes. Submitting sends the text to Meta, outside Zanoo.
