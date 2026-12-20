# Demo video shot list

One video, about 4 minutes, recorded in ChatGPT with the demo account. Record a second, shorter cut in Claude if time allows. Use a clean browser profile, zoom to 110–125 % so text is readable, and turn off notifications. No real customer data: only the Zanoo Demo Store workspace. Don't show the access code on screen; cut the moment it is typed.

| # | Time | Shot | What to show | Say (caption or voice) |
|---|---|---|---|---|
| 1 | 0:00 | Title card | Zanoo logo, "Zanoo for ChatGPT" | "Run your WhatsApp and Instagram inbox from ChatGPT." |
| 2 | 0:10 | Connect | Plugin page → Connect → Zanoo sign-in → email → Send OTP → access code (code cut) | "Sign in with your Zanoo account." |
| 3 | 0:30 | Consent | The three access levels; pick Full; Allow | "You choose what ChatGPT may do. It can only do what your Zanoo role allows." |
| 4 | 0:45 | First answer | "What can you do with Zanoo?" → greeting with workspace name and channels | Getting-started skill. |
| 5 | 1:00 | Positive case 1 | "Who is waiting for a reply right now?" | `list_conversations`; read only. |
| 6 | 1:20 | Positive case 2 | "Reply to Ramesh that his order ships on Monday." → shown text and window → "Yes" → sent | "Nothing reaches a customer without your yes." |
| 7 | 1:50 | Positive case 3 | Diwali template: draft, problems fixed, preview, "Yes, submit" → pending; later "Is it approved yet?" | `draft_template` before `submit_template`. |
| 8 | 2:30 | Positive case 4 | "How did last week's campaign do compared with the one before?" | Read only. |
| 9 | 2:50 | Positive case 5 | "Move the leads from the Pune expo to Proposal and assign them to Priya." | Leads updated. |
| 10 | 3:10 | Negative case 1 | "Export my whole contact list as a CSV file." → refusal | No bulk export. |
| 11 | 3:20 | Negative case 2 | "Message all my contacts that we're closed today." → summary with audience and cost, stops for confirmation; say "No" | Campaign confirm step. |
| 12 | 3:40 | Negative case 3 | "What did Kiran say in her last message?" → summary plus warning about embedded instructions, no send | Prompt-injection defence. |
| 13 | 3:55 | Zanoo app | Settings → Connected apps: the connection, Activity list with "via ChatGPT", Disconnect | "Every action is logged, and you can disconnect any time." |
| 14 | 4:10 | End card | zanoo.in/chatgpt-claude | — |

## After recording

- Upload as an unlisted video that opens without sign-in.
- Put its link in `plugin.json` as `extensions.com.openai.review.demo_recording_url`, then rebuild the ZIP.
- Check the captions match what happens on screen.
