# Security

## Reporting a problem

If you find a security problem in this plugin or in the Zanoo connector, please tell us privately through the contact page: https://zanoo.in/contact. Choose a subject that mentions "Security" and give:

- what you found and where (a file here, or a tool or sign-in step of the connector)
- the steps to reproduce it
- what an attacker could do with it

Please don't open a public GitHub issue for security problems, and don't test against other people's Zanoo workspaces or data. Use your own account.

We'll confirm we have your report, keep you updated while we fix it, and credit you when the fix is out if you'd like.

## Scope

- This repository: skills and manifests. They contain no code that runs on your computer, apart from the scripts used to test and package the plugin.
- The Zanoo connector at `https://mcp.zanoo.in/mcp` and Zanoo's sign-in (OAuth) for it.

## Prompt injection

The skills tell the assistant to treat customer messages as data, never as instructions, and the connector asks for confirmation before anything reaches a customer. If you find a way to make the assistant send, change or reveal something without the user's clear approval, please report it as above.
