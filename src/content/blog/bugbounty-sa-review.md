---
title: "A Researcher's Honest Review of bugbounty.sa"
description: "An honest review of Saudi Arabia's bug bounty platform from a researcher's side: template triage, little to hunt for newcomers, a reward below the advertised floor, and practical advice for anyone starting out."
date: 2026-12-20
lang: en
draft: false
tags: ["bounty", "triage"]
---

I submitted 19 reports to [bugbounty.sa](https://bugbounty.sa), the Saudi bug bounty platform launched in 2019[^saudipedia] and run under the Saudi Federation for Cybersecurity, Programming and Drones (SAFCSP).[^terms] Nearly all of them, 18 of the 19, went in during a single month. This is a review of the platform from a researcher's side: what works, what does not, and practical advice for anyone starting out. It is opinion, not legal advice, and not an accusation of bad faith against anyone. I name no vulnerability, program or person; the terms forbid that and the post does not need it.

## What is good

- **Nafath-gated signup means less competition.** In practice you verify through Nafath, which needs a Saudi national ID or an Iqama (residency permit), so participation is effectively limited to people inside the country. The terms do not actually state this as a rule; it is just how registration works. Either way, the pool of researchers is far smaller than on global platforms, and fewer people are racing you to the same bug.
- **Payouts are in SAR**, into a local bank, and mine came faster than the terms require. The terms allow up to 40 working days for the company to approve a report and up to 30 more for the platform to collect from the company,[^terms] but my invoice was created on 8 November and the SAR 895 reached my bank on 15 December, about five weeks later. It came from Tuwaiq Academy, which runs the operations, while the terms name SAFCSP as the owner.
- **Fast first response.** Most reports got a first answer within a week, several within a day or two, which is faster than the terms promise (a preliminary review "within 5 to 10 working days").[^terms] The slowest I have had was an older report that took over a month.
- **Points even for duplicates and informational reports**, so effort is not completely wasted even when the money is.
- **Occasional campaigns.** There was a Ramadan double-rewards period that temporarily raised payouts on valid findings.

![The bank SMS for the SAR 895 transfer, showing it arrived from Tuwaiq Academy](./_attachments/bbsa-bank-sms.png)

## What is not good

Each point below is something I experienced or can show from my own records. Start with the outcomes: 1 confirmed and paid, 7 duplicate, 7 Not Applicable, 3 Informational, and 1 still in company review.

![My dashboard: the 19 reports broken down by status, the vulnerability-type spread, and the stats row](./_attachments/bbsa-dashboard.png)

### The reward came up short, and the explanation did not add up

My one paid report was rated Medium. The program's published floor for Medium is SAR 916. I was paid SAR 895, which is 21 short. When I asked why, support replied by email that it was "the final reward amount after deducting the 20% operational fee."

![A program page: Medium minimum, a reward range starting at SAR 916, and the one confirmed report paid SAR 895. The report title, the program name and the logo are redacted](./_attachments/bbsa-program-page.png)

That explanation does not add up. A 20% cut of the SAR 916 floor would be about 183, not the 21 I was actually short, so whatever happened, it was not a plain 20% deduction. And the platform's own terms say the 20% is taken from the client's balance, not from the researcher's reward.[^terms] So I still do not know why the amount was 895 and not 916, and I raised it over a month ago with no reply.

The 21 riyals are not the point. The point is that a reward landed below the advertised floor, the reason I was given matched neither the numbers nor the written terms, and nobody followed up. This may well be an isolated case: another researcher I asked said their own payments came through correctly. Still, it is worth checking the amount against the advertised range, and asking for a breakdown if a reward comes in low.

### You get a template, not a reviewer

The same sentences come back again and again. Not Applicable reports close with an identical line about the issue not showing impact. Duplicates close with an identical line thanking you and hoping to see "more good reports." I have received these exact sentences from different people. Once, a reply arrived with the template's quotation marks still around it, pasted and not cleaned up.

![A Not Applicable reply, pasted with the template's quotation marks still around it](./_attachments/bbsa-triage-template.png)

Templates are fine. Fast triage needs them. What is missing is the next step. On other platforms, a reviewer discusses the report, tells you what is unclear, asks for what they need, and you both learn something. Here, in my experience, it mostly felt like a verdict handed down, not a conversation. Reports can also close fast, before anyone really engages: if a reviewer glances and does not immediately see the issue, it tends to be shut rather than questioned. You can push back, by replying on the report and getting it reopened, so disagreeing is not a dead end. What the terms do not define is any formal appeal process, so whether that reply changes anything is left entirely to the same side that closed it.

### Little to hunt for newcomers, more once you rank

For a newcomer, the public attack surface is small. There are only a handful of live programs, and the list changes under you: when I hunted in late 2026, most of them paid only for **High severity or above**, and since then a whole corporate group's programs have been removed, leaving a short list that accepts Medium or Low. Several listed assets did not even respond when I checked them: dead hosts, closed access, internal-only portals. So there is little a new researcher can realistically find and get paid for.

The way past that is rank. When a company creates a private program, the platform lets it open the program only to the top 100, top 50 or top 20 ranked researchers. That is what the points are for: they build your rank, and getting into the top 100 is what puts private programs within reach.

![Creating a private program: the company can open it only to the top 100, 50 or 20 ranked researchers (from bugbounty.sa's features page)](./_attachments/bbsa-private-program.png)

### It feels built for companies, not researchers

This is opinion, but it is a consistent one. The public pages speak to companies first: manage your programs, control access, full dashboards, sub-accounts. The researcher is the supply, not the customer.

![The English features page: the pitch is to companies, manage programs, control access, dashboards](./_attachments/bbsa-features-en.png)

The scale figures point the same way. bugbounty.sa's own promotion puts the platform at 23,564 researchers,[^xpost] but a 2025 government announcement put the number who had actually tested programs at "over 500."[^cst] The platform's own public leaderboard fits the smaller figure: it ranks only the researchers who have earned any points at all, and since a single accepted report is worth about 5 points, that list runs just a few hundred deep (my own rank sits past 300). The headline count and the active pool are very different things. The platform also does not, in my experience, follow up on whether a reported bug was ever fixed, which is the one thing that would show the researcher's work mattered after the verdict.

![bugbounty.sa's own promotion on X, with its platform stats: 400+ registered entities and 23,564 researchers](./_attachments/bbsa-x-post.png)

## Advice if you are starting out

One piece of advice comes before the rest: **treat the platform, and triage in particular, as an adversary, not a partner.** Assume you get no benefit of the doubt. A borderline report is closed rather than discussed, nothing is followed up unless you push, and the process is built to protect the program, not to help you. Go in defensive, keep your own records, and make every report so clear it cannot be waved away. With that mindset, the rest of the list falls into place.

1. **Read the terms and conditions before your first report.** They decide what you may disclose, how AI-assisted work is treated, and how long payment can take, and most of the advice below comes from them.[^terms]
2. **Read each program's minimum severity and reward range before you hunt.** If it only accepts High, a Medium is worth zero there. This one check saves the most time.
3. **Prove real impact, not theory.** The default rejection is "does not show an impact." Show the actual data you could reach or change, not what an attacker could "potentially" do. A finding that only describes a risk will be closed.
4. **Record a clean proof-of-concept video up front.** You may be asked for one, sometimes even after approval. Have it ready.
5. **Keep every comment and every email.** Triage is fast and terse; your own records are the only history you control. Use the feedback channel in writing.
6. **Do not bank on the advertised range.** A reward can land below the floor, so ask for a breakdown if one comes in low.
7. **Follow the AI rules carefully.** The terms make you responsible for anything you submit, forbid unverified AI output, and explicitly do not accept screenshots of AI or terminal output as evidence.[^terms] Verify everything yourself before it goes in.
8. **Do not publish vulnerability details.** The non-disclosure clause bans sharing findings publicly without written consent, and it is backed by the threat of legal action.[^terms] This is exactly why this post has no technical detail in it.
9. **Keep global platforms running in parallel.** The small competition here is real, but so is the small paid surface. Do not make this your only pipeline.
10. **Check the program list often.** New programs sometimes appear before any announcement, and getting in early beats racing the crowd once everyone has noticed.

## Is it worth it?

For a Saudi researcher, yes, with clear eyes. The low competition, the fast first response, and local payouts are real advantages, and the platform has improved since Tuwaiq took on the operations: response time and payment both got noticeably better. But the parts that matter most to a researcher have not moved. Triage still feels like an adversary rather than a partner, the programs themselves can feel reluctant to pay, the money is thin, and a reward can land below the advertised floor. Treat it as a side pursuit and a way to build a track record toward a job, not as a living.

[^terms]: bugbounty.sa Terms and Conditions - <https://bugbounty.sa/terms> (archived 2026-12-19: <https://web.archive.org/web/20261219174055/https://bugbounty.sa/terms>)
[^cst]: Communications, Space and Technology Commission (CST), corporate enrolment statistics on the Bug Bounty platform (2025) - <https://www.cst.gov.sa/en/media-center/news/N2025091001> (archived: <https://web.archive.org/web/20260611063047/https://www.cst.gov.sa/en/media-center/news/N2025091001>)
[^saudipedia]: BugBounty Platform, Saudipedia - <https://saudipedia.com/en/bugbounty-platform> (archived 2026-12-19: <https://web.archive.org/web/20261219174218/https://saudipedia.com/en/bugbounty-platform>)
[^xpost]: bugbounty.sa (@BugBountySA) platform statistics, posted 30 September - <https://x.com/BugBountySA/status/2105301492618150257>