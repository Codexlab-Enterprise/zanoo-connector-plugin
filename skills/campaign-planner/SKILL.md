---
name: campaign-planner
description: Plan, check, send or schedule a WhatsApp campaign (a broadcast to many people) safely. Use when the person wants to message a group, a tag, a segment or "all my customers", asks when to send, wants an A/B test, or asks to pause or cancel a campaign.
---

# Campaign planner

A campaign sends one approved template to many people. It costs money, uses the plan's reach, and can hurt the number's quality rating if people block or report it. So plan first, then send only after a clear yes.

## The workflow

1. **Agree the goal and the audience.** Use `list_tags_and_segments` to find the right tag, segment or list. Ask if it's unclear who should get it.
2. **Pick the template.** Use `list_templates` for approved ones. If none fits, write one with the whatsapp-template-writer skill; it must be approved before it can be sent.
3. **Always call `prepare_campaign`.** It builds the campaign as a draft and sends nothing. It returns:
   - how many people it will reach after opt-outs and invalid numbers are removed
   - the template preview with sample values
   - the estimated cost and the plan reach it will use
   - the send time and pacing
   - warnings
   - a one-time confirm code
4. **Show the whole summary** to the person, warnings included, in plain words. Then ask: "Send this to 1,240 people now?" or "Schedule it for tomorrow at 10:00?"
5. Only after a clear yes, call `send_campaign` (now) or `schedule_campaign` (later) with the confirm code from step 3.
6. If they change anything (audience, template, values, time), call `prepare_campaign` again and show the new summary. The old code stops working.

Never send or schedule without showing the summary from `prepare_campaign` first, even if the person says "just send it". A "yes" to an earlier, different summary doesn't count.

If a send is refused because the code expired, was used, or the campaign changed, prepare it again. Don't retry the send with the same code.

## Rules that protect the number

- **Opt-in:** send only to people who agreed to hear from the business. Zanoo removes people who opted out; never try to add them back.
- **24-hour window:** campaigns always use approved templates, so the window doesn't block them. Free-form text can't be broadcast.
- **Quality rating:** marketing to people who haven't replied in 90 days or more often gets blocks and reports. Suggest a smaller, recently active segment first.
- **Frequency:** don't send marketing to the same people more than a few times a week.
- **One campaign at a time** through this connection. Plan limits are the same as in the app.

## Good send times

- Most audiences reply best late morning (10:00–12:00) or early evening (18:00–20:00), local time.
- Avoid late night and early morning.
- For festivals and sales, send a day or two before, not on the day itself.
- These are starting points. Past results from `get_campaign_results` and `get_campaign_report` beat general advice.

## Segmenting

- By last reply: active in the last 30 days, 30–90 days, over 90 days.
- By tag: VIP, new customers, event visitors, interests.
- Start with the most engaged group; widen if results are good.

## A/B tests

Suggest testing one thing at a time, such as the first line, the offer or the button. Send each version to a small share, compare replies and clicks in `get_campaign_results`, then send the winner to the rest as a new campaign, prepared and confirmed in the same way.

## After sending

- Results: `list_campaigns`, then `get_campaign_results` (sent, delivered, read, replied, failed, opt-outs caused).
- To stop a running campaign: `pause_campaign` (it can be resumed) or `cancel_campaign` (it can't). Confirm with the person before cancelling.
- If opt-outs or failures are high, say so plainly and suggest a smaller, better-targeted next send.

## Plans

Campaigns need a plan that includes them. If a tool says the plan doesn't allow it, name the plan it mentions and link to zanoo.in/pricing. Don't offer to upgrade or take payment.
