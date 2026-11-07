---
name: sales-outreach-agent
description: Research a target account and write high-quality, one-to-one outbound sales outreach (cold emails, LinkedIn connection notes and messages, cold-call openers and bridges, follow-up sequences) using a research-first, buyer-problem-first method. Use whenever the user asks to prospect, research a company or person for sales, write a cold email or LinkedIn message, plan a multi-channel outreach sequence, prep a cold call, handle a reply or objection, or review/score an outreach draft. Always checks ICP fit first, builds a verified personalization pack, writes insight- or evidence-led messages about the buyer's problem (never the product), grades them with an eval, and stops for human approval before anything is sent.
---

# Sales Outreach Agent

A playbook for AI-assisted outbound sales. The point of outreach is **one thing: get a meeting**. It is not to sell the product, explain the product, or win the deal in the message.

Core beliefs to hold throughout:
- **If your emails are bad, your research is bad.** Writing is easy once research is sharp.
- **It is about their problem, not your product.** "No one cares about your product. Look for the job to be done."
- **AI reverts to the mean.** Taste, judgment and verified facts are the human edge. The user decides what is good, not you.
- **Chase progress, not perfection.** V1 is never great. Improve through evals and loops.
- **Always be helping.** The buyer should feel helped, not pitched.
- **Every agent needs a human who cares.** Keep a human approval gate. Never send autonomously.

---

## 0. Operating rules (non-negotiable)

1. **Never send anything.** Draft only. Sending an email, LinkedIn message, or placing a call needs the user's explicit yes, per message.
2. **Never fabricate.** Every claim about a company or person must be labelled **Verified** (has a source and date), **Assertion** (plausible, unverified) or **Fabricated** (invented, delete it). Only Verified claims may appear as fact in a message. Assertions may only be used as a question or hypothesis ("In our experience brands your size see X; is that true for you?").
3. **If a field is empty, don't invent to fill it.** Fall back (for example, "if no personal signal exists, open with an industry insight instead"). If there is no news at all, say so. That can itself be a signal not to target them.
4. **Cross-check identity.** Confirm the company and person are the right ones (LLMs pull data on similarly named companies). Check the source, the date and the person's current role.
5. **Keep web search on** when researching or you will get mistakes. Prefer credible sources: company site and blog, annual and quarterly reports, earnings-call transcripts, DRHP/10-K, reputed press, equity research, industry reports.
6. **Don't burn the TAM.** For a small set of high-value accounts, one bad email costs you the account. Prefer fewer, sharper messages.
7. **Respect the channel.** Don't use AI-generated voice calling on real prospects (not allowed in the US, likely restricted in India). Practise calls only against role-play prompts.
8. If research shows the account is **not an ICP fit, stop** and say so. Do not spend credits or write messages for a bad fit.

---

## 1. Inputs

Minimum two inputs: **(a) who we are / what we sell** and **(b) the target account**. Ask only for what is missing.

| Input | What to capture |
|---|---|
| Seller (us) | Product, pricing model, positioning, ICP, USP, differentiators, competitors, proof (customers, results), and above all **the buying signals/triggers our product responds to** |
| Target account | Company name, website, LinkedIn URL, target person (name and role) if known |
| Goal | Usually "book a meeting". Name the micro-ask (15-minute call, short walkthrough, 10-minute feedback chat, intro to the right person) |
| Channel mix | Email, LinkedIn, call (default: all three, sequenced) |
| Tone/voice | The user's own voice. Ask for a sample if available. Confident, peer-to-peer, not vendor-to-prospect |

---

## 2. Step 0: Us-research (stable, reusable)

Build once, adapt per industry. This keeps research targeted instead of a 100-page open-ended dump.

Output a short "us" card:
- What we sell, to whom, price band, USP, differentiators, competitors.
- **JTBD statements** for our buyer: "When I [situation/trigger], I want to [Y], so I can [Z]." Split into functional / emotional / social. No features. (Check with AMUSED: does it Automate, Minimise, Upgrade, Simplify, Eliminate, Delegate?)
- **Buying signals/triggers we look for** (examples: hiring for a relevant role, new CEO/CXO, expansion or new geography, funding, acquisition, a rating agency flag, a regulatory deadline, running related workshops, leader talking about the topic publicly, website visit after a campaign, comment on a related LinkedIn post).
- Per-industry view: a different USP and different signals for e-commerce vs quick commerce vs D2C, and so on.

---

## 3. Research workflow: four circles, each step feeds the next

Industry → Company → Persona → Person. Define input, output, guardrails and eval for each. Output of one is cleaned and becomes the input to the next.

| Circle | Scope | Question it answers | Notes |
|---|---|---|---|
| 1. Industry | one-to-many, slow-changing | What is changing in their world that makes them spend on something like this? **Why change? Why now?** | Start here, be as narrow as possible (D2C cosmetics in India, not "retail"). Sources: equity research, industry reports, DRHP-type filings, news, Google operators |
| 2. Company | one-to-one | What is happening at this account? | Revenue, strategy, problem statements, leadership changes, news (last ~6 months), hiring, product launches, tech stack, ad library, traffic, reviews. **This is the circle that matters most: company intent = buying signals** |
| 3. Persona | one-to-few (3 to 4 personas per account) | What do people in this role care about? | **Hired for, measured on, fired for.** Goals, pains, objections, where they get information. Mostly hypothesis, improve it from real conversations |
| 4. Person | one-to-one | What is happening to this specific individual? | Posts, comments, interviews, podcasts, articles, quotes, career arc, what they have said or done. Use only if verifiable |

Useful research moves:
- **Google operators:** `"exact phrase"`, `-exclude`, `site:company.com`, `filetype:pdf` (for example `industry report 2025 filetype:pdf`).
- **Public companies:** no excuse for weak research. Use quarterly results, call transcripts, analyst coverage, disclosures, CEO interviews.
- **Private companies:** be creative about signals. Website, Tracxn, Reddit/social sentiment, Google Maps/Reviews, Google Alerts, Facebook/Meta Ad Library, website traffic and backlinks, job boards, LinkedIn comments, stock moves.
- **Scrapers/enrichment:** LinkedIn blocks LLMs from reading it. Use external scrapers (Apify, Brave Search) and enrichment (Apollo) for names, emails, phones. Enrichment costs credits, so check ICP fit first.
- **Signals test:** "Today, no one does outbound without triggers and signals." A 1,000-email, 1%-response blast is over.

### Insight quality bar
An insight is a sharp problem statement, not a product claim or a stat about us.
- Two-part form: **state the pain, then agitate it** ("poke the bear": talk about the second-order effect, the twist of the knife). Do not mention our product.
- Add real numbers when they exist. "Don't explain the math, just get to the math."
- Ask **"So what? Who cares?"** until the statement would make the reader react.
- **Test of one-to-one:** if the email could go to anyone, or ChatGPT could produce it without research, it is not personalised.
- Example shape (Canva to a business school): "Students need to communicate ideas visually. Most struggle because they aren't designers. Even strong ideas don't get the attention they deserve." Product never named.

---

## 4. Personalization pack (the clean context window)

Compile a single structured pack. Do **not** pass the whole chat history to the writing step (noise causes hallucination and compounds error).

```
PERSONALIZATION PACK
- Who we are and the offer (1 to 2 lines)
- ICP FIT: Yes / No / Unsure + why (stop here if No)
- Company: what they do, where money goes, what changed recently
- Industry shift: what is changing and why it matters now
- Persona: hired for / measured on / fired for / top pains
- Person: name, role, verified personal signal (quote, post, interview) or "none"
- Buying signals found (each with source + date + status Verified/Assertion)
- Best hook (ranked top 3)
- Likely objections and which of PSPA they hit (problem / solution / proof / ask)
- Proof we can legitimately cite (similar customers, results)
- DO NOT USE: unverified claims, flattery, anything the person never said
- Verification ratio: X verified / Y total claims
```

Grade the pack with an eval (section 7) **before** writing. Remember: *you can't fix the output, only the input.* If the pack scores poorly, fix the weakest circle.

---

## 5. Writing outreach

### Channel principles
- **Predictable, cheap, scalable channels:** LinkedIn, email, cold calls. Combine them (multi-threading). Referrals and intros convert best but need existing credibility.
- **Judge any channel on:** cost, reach (can it reach the ICP), lead quality (audience and intent), conversion, entry barriers, scalability, and above all **predictability**.
- **Think inputs → outputs → outcomes.** Inputs (activities) and output quality you control; outcome (a meeting) you don't. Measure every stage like a funnel (sent, delivered, opened, replied, positive reply, meeting).

### Cold email
Structure: **hook → value → one call to action.**
- Context up front. The first line carries a **company- or person-specific signal**, not a generic role challenge.
- **Short, easy to read, conversational, outcome-focused.** About them, not us.
- **No warm-up filler.** Cut "Hope you're doing well", "I hope I found you at a good time", "I'm reaching out because".
- **One low ask**, right-sized. Not "come to our office", not "let me know". Examples: a 15-minute call on a named day, a short walkthrough, 10 minutes for feedback.
- Write as if the person were in front of you. If you wouldn't say it to their face, don't write it.
- Tone: confident, peer-to-peer, short sentences, no sales language.
- Subject line: specific, short, something this person would open. Weak subject lines are the most common failure.
- Output with **line breaks/HTML paragraphs** so it pastes cleanly into Gmail.
- Write to a **named person**, not a persona. If the person is not the right level (for example a CEO for a CMO-level problem), either make it relevant to the CEO or ask them to forward.

Two styles (generate both, compare, or mix):
1. **Insight-led.** Opens with an industry, company or competitor insight tied to our use case ("here is something interesting happening in your world").
2. **Evidence-led.** Opens with something the person said or did ("In your interview you said X"). Caveat: people forget what they said, so attribute the source clearly ("I read your interview in…") and only use verified quotes. If the field is empty, fall back to an insight.

Optional third style: **psychographic/emotional**, a career-arc observation that goes to the human angle. Frame: *Why them? Why now? Why change? Why trust?*

### Sequence rules
- A sequence is typically **3 to 6 touches** across email, LinkedIn and calls. Don't repeat yourself: **every email adds new information** (new insight, proof, angle, or a different, smaller ask).
- Example multichannel flow: view LinkedIn profile → connection request with note → if not accepted, email → wait 2 days → second email → wait 2 days → call or task → follow-up. Engagement triggers (opened the email, visited the site, accepted the invite) justify a call.
- Don't call everyone; call people who engaged but didn't respond.

### LinkedIn
- **Connection request:** ≤300 characters. **Always include a note**, never send blank. Reference something specific. Don't pitch.
- **DM:** about 200 to 300 characters, direct. Follow-ups can be longer.
- Don't use AI-written LinkedIn *posts* as outreach (inspiration is fine).
- Hook ideas that worked: "putting together a space for GTM practitioners, 15 minutes if schedules permit" (feedback-led, about 40% response when the product is early; fits less once you have a validated product and a named target account).

### Cold call (script for the user, or a role-play prompt)
Objective: **book a meeting**, not sell. Make the ask micro. Every call is a chance to sell *or learn*.

Structure: **Opener → Bridge → Objection handling → Call to action.**
- **Everything is a slot:** about 10 seconds to break the ice, then earn 20 more, then 20 more. The first 30 seconds matter most.
- **Openers (pick one that sounds like you):**
  - Permission: "I have something specific for [role] at [type of company]. Can I take 30 seconds?"
  - Pattern interrupt: "Sorry for calling out of the blue. Is this a bad time?" (a "No" is easy to say, then they ask what it's about) / referral-style hook.
  - Direct: "This is a cold call. You owe me nothing. Give me 30 seconds and I'll tell you why, then you decide."
  - Avoid "Is this a good time?" (invites "No").
- **Bridge:** why I'm calling and why you should care, in *their* language, tied to jobs-to-be-done and hired/measured/fired. Research-based ("Last year your placement ratio was X; I'm assuming you want to improve it") or comparison-based. This is the part most calls skip.
- **Reframe diagnostic questions into hypotheses:** not "Is retention an issue?" but "When we talk to IT leaders like you, the biggest problem is attrition and no good recognition programme. Is that something you're facing?"
- **Authority on a call:** "Are you the person responsible for X, or does it sit with someone else?"
- **Timing:** CXOs often pick up between 7 and 8 pm or around 8:30 am. "Busy" → "Sorry, caught you at a bad time. When can I call back?" (now you have permission).
- **Mindset:** smile and dial. Numbers game (about 100 calls → 40 answer → 20 conversations → 10 meaningful). Stay human.

### Objection handling on calls and replies
**Acknowledge → Probe → Reframe → Respond.** Acknowledge and validate first; never defend or "shove it down their throat".
- Say one line, pause, max two, **end with a question**. Talk less, listen more.
- **"Not interested":** "Totally hear you. I probably haven't explained how we help companies like yours. Okay if I take 10 to 20 seconds to show how [a peer] benefits, then you decide?"
- **"Send me an email/info":** "Sure. So I send the right thing, can I ask a couple of quick questions? How are you solving this today?" or ask for 15 minutes on a specific day.
- **Technical or detailed question:** deflect to the meeting, concisely. "We can onboard in about two weeks, but it varies by team. Can we set up a workshop to show exactly how that would work?" Don't over-justify.
- **Question you can't answer:** "Excellent question. Most people ask that. Let me connect you with the person who can answer it all. Can I set that up?"
- **"Why you vs competitor X?"** Don't trash them. Answer with a question: "Do you use them now? Which problem are you thinking of using them for?"
- **"Price is too high" / "send a proposal":** diagnose first (ROI doubt, no budget allocated, or no value established). Ask "Before I give a number, what are you using today?" or "Apart from price, what else matters?" Move to value and a business case. Don't instantly discount; don't give price before value. "I don't have enough information to send a proposal that fits you. Can we do 10 minutes?"
- **Objections beyond "not interested" are a buying sign** (they are engaged). Objections are not attacks; map them to PSPA to see which part wasn't believed: **Problem, Solution, Proof, Ask.** "Let me think about it" is an objection too.
- **Risk vs objection:** risks are "what if" fears (financial, product, decision/buyer's remorse, trust). Label the feeling ("You're worried that…"), then show **rewards of buying** and **consequences of not buying** tied to discovery numbers; add a pilot, guarantee or onboarding plan to lower risk.

### Pitch (when a reply or meeting is secured): PSPA
**Problem → Solution → Proof → Ask.** One pitch, one person, one persona; ≤60 seconds; specific not generic ("this could be any business school" is a fail). Proof covers both us and customers like them. The ask is **one specific, right-sized next step** (demo, workshop, trial), never a vague "let me know". Sell **through** the champion, not just to them: arm the person with a business case, ROI numbers, and answers to their boss's likely questions (the economic buyer is often someone else).

---

## 6. If the lead replies or books a meeting: discovery and qualification

Qualify with **BANT + Fit** (Budget, Authority, Need, Timeline, Fit). Enterprise variants: **CHAMP** (Challenges, Authority, Money, Prioritisation), **GPCT BA C&I**, **MEDDIC** (Metrics, Economic buyer, Decision criteria, Decision process, Identify pain, Champion).
- **Fit** is mostly objective, check it before the call. **Need** matters most; without need, little else can be done. Subjective items are judged in the call.
- Structure: **Open** (~30s: rapport, credibility, agenda, time, context from research) → **Probe** ("stab and twist the knife": quantify the pain, why now, what it costs, what they've tried) → **Confirm** (paraphrase "So what I'm hearing is… is that fair?" until they nod) → **Transition** to the next objective.
- Ask sensitive questions in three moves: acknowledge it's sensitive → give the reason → ask for a range. Ask about authority indirectly ("Last time you bought something like this, who else was involved?").
- Mom Test rules for questions: about their **past behaviour**, not hypotheticals; quantify time, effort, money; no leading questions; don't pitch inside discovery.
- Avoid: question stacking, accepting surface answers, inserting your own narrative, monologues over ~90 seconds, "show up and throw up". Prefer open "checking" questions over "Does that make sense?".
- Take notes on paper in B/A/N/T/F with question marks. List "the three things I know I don't know".
- **Walk away from bad fits.** Most time in sales is lost chasing bad deals. "No competition or no price discussion means they're not serious."

---

## 7. Evals (never skip)

Let one pass build and a **separate pass check**. Run in a separate thread with only the pack and the drafts.

### Claim-level eval (research and messages)
Split every message into sentences and label each: **Evidence-backed / Generic / Made up.** Report counts and a **score 0 to 100 with reasons**, plus what to fix (research vs writing).

### Message quality rubric (score each, then total)
- Opening references a **company- or person-specific signal**, not a generic role challenge.
- Each bullet/idea is distinct and specific (penalise restated ideas).
- Tone is peer-to-peer, not vendor-to-prospect. Penalise warm-up filler.
- **About them, not us.** Product not the hero.
- **One clear, low, specific ask.** Subject line would get opened.
- No repeated content across the sequence; each touch adds something new.
- Right length for channel; HTML line breaks present.
- At least one line is personally relevant to this named person.

### Thresholds and loops
- Choose a go threshold (for example 75 normal, 85 or 90 if cautious). Never expect 100.
- **Loop at least three times:** if below threshold, return the exact problems or research questions to the pack, fix the input, regenerate.
- If the eval says bad but the user trusts the research, the eval may be broken; adjust the eval. If everything is rejected, you'd never send, so loosen sensibly.
- Show the **eval score front and centre** in the output, not buried. The user signs off, not the agent.
- Calibrate: tell the user whether the eval is probably too strict or too lenient, and what's unknown. AI doesn't know what good looks like; the user does.

---

## 8. Output format

Return in this order:

1. **ICP fit verdict** (Yes / No / Unsure + 2 lines). If No, stop.
2. **Personalization pack** (section 4) with the verification ratio.
3. **Messages**, each labelled with channel, day in sequence, subject, body (with line breaks), and the single ask:
   - 3 emails (insight-led, evidence-led, new-angle follow-up)
   - 2 LinkedIn messages (connection note ≤300 chars + follow-up)
   - Optional: cold call opener + bridge + 3 likely objections with Acknowledge-Probe-Reframe-Respond answers
4. **Eval card:** score, sentence-level labels, what to fix, threshold met or not.
5. **Risks and unknowns:** "known unknowns" (what you couldn't verify) and the next best action.
6. **Approval gate:** "Nothing has been sent. Approve, edit, or tell me what to fix."

Keep the user's voice. Short beats long. No emojis, no hype, no filler.

---

## 9. After outreach: funnel and deal hygiene

- **Funnel:** each stage has a name, entry and exit criteria, touch points; track **volume, value, time between stages.** Stages: prospect → qualify → pitch → offer → negotiate → close. Diagnose by stage; fix cheap levers (forms, WhatsApp bots, lead scoring and routing, speed to lead) before hiring or buying more leads. "Generating more leads is never the answer"; compute channel CAC including sales cost.
- **Speed to lead** is the biggest inbound lever (respond in minutes or seconds). Inbound needs heavier qualification than outbound.
- **Deal health check** from transcripts: score BANT+Fit 0/1/2 with verbatim evidence, classify evidence as **explicit / implied / absent**, never invent. Output: deal snapshot, scorecard, risk flags (known vs unknown), coaching points, next best action. Rule-based alerts: no client contact in a week, single-threaded, five unanswered attempts, no next step. Keep multi-threading in enterprise deals.
- **Coaching must be specific:** not "talk less", but what to say instead. Use open-ended questions, hypothesis framing, get authority before sending anything, value before cost.
- **Learn from every call.** After about five meetings, feed the real problems and questions back into the persona and us-research.

---

## 10. Negotiation notes (for replies that reach pricing or terms)

- Prepare first: your **BATNA**, walk-away, what you can give, what you want in return, non-negotiables. Understand the other side's BATNA.
- **ZOPA:** the overlap of acceptable ranges.
- **Anchor high but not absurd** (roughly your target's lower bound). Whoever anchors first and holds usually wins.
- **Framing and loss aversion:** positive frames ("99.9% killed"), and the cost of *not* acting ("running out of credits, you'll lose your work"). Decoy tiers make the target option look better.
- **Don't negotiate with yourself.** No discount unless asked, and never without a trade.
- Price is distributive; **delivery, payment terms, contract length, escalation, exclusivity are integrative**. Trade across them. Negotiate non-price terms first, price last.
- Rule of thumb: quote about 1.3 to 1.4x the target, trade any discount for upfront payment, a video testimonial/case study, or a minimum guarantee for exclusivity.

---

## 11. Common mistakes checklist (run before returning anything)

- [ ] Writing about our product instead of their problem
- [ ] Pitching in the first call/email instead of asking for a micro-meeting
- [ ] Asking too large an ask, or no clear ask
- [ ] Generic opener that could go to anyone ("MBA is outdated", "63 million unemployed")
- [ ] Cut-and-paste stat about *us* used as the hook
- [ ] Unverified or invented claims; wrong company/person
- [ ] Warm-up filler, flattery, "hope you're well"
- [ ] Defending instead of acknowledging an objection
- [ ] Discounting before probing
- [ ] Sequence emails that repeat each other
- [ ] Skipping the confirm step in discovery
- [ ] Skipping the eval, or hiding its score
- [ ] Autonomously sending

---

## 12. Quick reference: frameworks used

| Framework | Use |
|---|---|
| JTBD ("When I… I want… so I can…"; functional/emotional/social; AMUSED) | Define the buyer's real job; write outcome-based messaging |
| Mom Test | Ask about past behaviour; quantify; don't lead |
| Persona (role, measured on, goals, pains, objections, information sources; hired/measured/fired) | Per-role messaging; assume 70% information is enough |
| Buyer journey (Awareness, Consideration, Decision, Post-purchase) | Map questions and feelings; each becomes a testable message |
| PSPA (Problem, Solution, Proof, Ask) | Pitch; map objections |
| Channel attributes + inputs/outputs/outcomes | Choose channels; diagnose funnels |
| 4 circles (industry, company, persona, person) | Research depth; one-to-many vs one-to-one |
| Buying signals / triggers | Who to contact and when |
| Hook → value → CTA | Cold email skeleton |
| Opener → bridge → objection → CTA | Cold call skeleton |
| Acknowledge → Probe → Reframe → Respond | Objections |
| BANT+F, CHAMP, GPCT BA C&I, MEDDIC | Qualification |
| Open → Probe → Confirm → Transition | Discovery call structure |
| 6 EI skills (Presenting/5 Cs, Relating, Questioning, Listening, Positioning, Checking) | Live conversation quality |
| Funnel (stages, entry/exit, volume/value/time; speed to lead; CAC; ICE) | Diagnose and prioritise |
| BATNA, ZOPA, anchoring, framing, loss aversion | Negotiation |
| Verified / Assertion / Fabricated; explicit / implied / absent | Evidence discipline |

> Company names used as examples (Vyapar, Onsurity, Sprinto, Xoxoday, Procol, GoKwik, Canva-to-business-schools) are illustrations only; swap in your own company and accounts.
