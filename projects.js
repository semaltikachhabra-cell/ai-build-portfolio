// SINGLE SOURCE OF TRUTH. Newest entries go at the top of the array.
// The site renders entirely from this file; never hand-edit index.html to add a project.
//
// Each project is rendered as a planet. Fields:
//   id          unique kebab-case slug
//   planet      1-2 words shown on the planet's sign board ("Kargo", "Mesa Sports")
//   title       full name (shown in the expanded panel)
//   brief       ONE punchy line, plain words, no hype (shown under the title)
//   date        YYYY-MM-DD (when it was built)
//   type        "app" | "website" | "automation" | "skill" | "document" | "research" | "design" | "other"
//   status      "idea" | "in-progress" | "shipped"
//   problem     why it exists (panel: "The mission")
//   summary     what it does, concretely (panel: "What I built")
//   extras      (optional) extra sections after "What I built": [{ label, text }]
//   howAIHelped what Claude did vs. what I did (panel: "AI's part")
//   learned     (optional) one honest takeaway (panel: "Log entry")
//   tools       array of tools/tech used
//   links       array of { label, url }
//   path        (optional) local folder/file where the work lives
//
// Writing rules: written for a stranger, so no context needed (no class, school or
// person names unless the user asks). Say what actually happened, no invented
// numbers, no buzzwords. Every entry is read and approved by the user before it is added.

window.PORTFOLIO = {
  owner: "Semaltika Chhabra",
  tagline: "Every build is a planet. Pick one. Land on it.",
  projects: [
    {
      id: "glowleaf-creator-outreach",
      planet: "Glowleaf Outreach",
      title: "Creator Outreach Agent",
      brief: "An email agent that invites a list of creators, haggles within approved fee limits, reads their replies and reports back once.",
      date: "2026-12-01",
      type: "app",
      status: "shipped",
      problem: "A skincare brand spends about nine days emailing creators one by one and negotiating each fee, and about one deal in four closes above the approved rate. The goal was to let a manager upload a creator list and hear back once, with every creator confirmed or clearly accounted for.",
      summary: "A web app on Vercel with a drag-and-drop upload for an Excel roster. It emails every creator through the Gmail API with OAuth, then reads their replies as they arrive. It offers the standard fee, agrees to a counter up to the creator's approved maximum, counters once at the maximum, and politely declines if they still ask for more. Out-of-brief asks such as exclusivity go to the manager as separate escalation emails. Unclear replies get one clarification, silence gets one reminder, and anyone who asks to stop is never emailed again. A bad file sends nothing to creators and tells the manager what is wrong. A live dashboard shows each creator's status and every email.",
      howAIHelped: "Claude wrote the whole system and ran it against a mock mailbox, then real inboxes, finding and fixing several bugs along the way: a call with no timeout that froze the poller, Gmail hiding replies after they were opened, and a free-plan limit that broke a deploy. Gemini classifies each reply as accept, counter, decline, out-of-scope, stop or unclear. The fee rules are enforced in code, so nothing a creator writes can push a fee past its limit. I set up the OAuth client, approvals and demo, and chose the tone of the emails and the visual style.",
      learned: "Replies can't depend on \"unread\": opening a mailbox quietly hides them from the app. Tracking processed message IDs and ignoring old mail fixed it.",
      tools: ["Node.js", "Gmail API (OAuth)", "Gemini API", "Vercel (serverless + Blob storage)", "GitHub"],
      links: [
        { label: "Live app", url: "https://glowleaf-outreach-sam-d4ad.vercel.app" },
        { label: "Code", url: "https://github.com/semaltikachhabra-cell/glowleaf-outreach" }
      ],
      path: "/Users/semaltikachhabra/Desktop/study notes bf and br/glowleaf-outreach"
    },
    {
      id: "sprinto-cold-outreach-pipeline",
      planet: "Cold Outreach",
      title: "Cold Outreach at Scale",
      brief: "A Python pipeline that takes company domains, qualifies them, finds a contact and drafts a personalised cold email.",
      date: "2026-11-17",
      type: "automation",
      status: "in-progress",
      problem: "Manual outbound takes 15-20 minutes per company and quality drops down the list. The research, contact-finding and first draft repeat every week, so a system can do them and leave only review and send to a person.",
      summary: "Seven small modules: scrape a site, extract facts with supporting quotes, qualify against an ICP file with a capped agent loop, find a contact, name two pain points, draft the email and send it to my own address only. Each company gets a trace file showing every input, output and reason. Tested on real SaaS domains in dry-run.",
      howAIHelped: "Claude designed the structure and wrote the code. I set the ICP, approved each paper-first step and made the calls on the model and sending setup.",
      learned: "Testing on real sites showed a model saying 'false' when a page was silent. Requiring a quote for every fact fixed it.",
      tools: ["Python", "Gemini API", "Claude Code", "BeautifulSoup", "Pydantic"],
      links: [],
      path: "sprinto-outreach/"
    },
    {
      id: "sales-outreach-agent-skill",
      planet: "Outreach",
      title: "Sales Outreach Agent",
      brief: "A free Claude skill that researches a prospect and drafts cold outreach, then waits for your yes.",
      date: "2026-11-02",
      type: "skill",
      status: "shipped",
      problem: "Most cold outreach fails for two reasons: thin research and messages about the product instead of the buyer. This skill makes an AI agent fix both. It researches first, writes about the buyer's problem, and never sends anything on its own.",
      summary: "A Claude skill anyone can use for outbound sales. You give it what you sell and who you want to reach. It checks whether the company is a good fit, researches the industry, company, role and person, then drafts the cold email, LinkedIn note, call opener and follow-ups. Every claim in a message is tagged verified, assumed or invented. It scores its own drafts and stops for your approval before anything is sent.",
      howAIHelped: "I built it with Claude, which turned a sales playbook into step-by-step instructions an agent can follow: research, personalisation, writing, objection handling and self-scoring.",
      learned: "Research quality decides email quality. A self-score plus a human approval step is what stops an agent from inventing claims.",
      tools: ["Claude Skills", "Markdown"],
      links: [
        { label: "Read the skill", url: "skill.html?f=skills/sales-outreach-agent/SKILL.md" },
        { label: "Raw file", url: "skills/sales-outreach-agent/SKILL.md" }
      ],
      path: "skills/sales-outreach-agent/SKILL.md"
    },
    {
      id: "ai-build-portfolio",
      planet: "This Site",
      title: "AI Build Portfolio",
      brief: "You're standing on it.",
      date: "2026-10-27",
      type: "website",
      status: "in-progress",
      problem: "I wanted one place that shows everything I build with AI, and I didn't want it to be a flat list of links.",
      summary: "A portfolio you fly through instead of scrolling. Every project is a planet with a sign on it. You steer a rocket across the map, land on a planet, and its story opens. The planets and the galaxy are drawn live in your browser. All the content lives in one file, so adding a project adds a planet.",
      howAIHelped: "Claude designed and coded it. It adds each new build to the map once I say yes.",
      learned: "Keeping the content in one file let me redesign the look several times without touching a single project.",
      tools: ["HTML", "CSS", "JavaScript", "WebGL", "Claude Code"],
      links: [],
      path: "ai-portfolio/"
    },
    {
      id: "franchise-compass",
      planet: "Compass",
      title: "Franchise Compass",
      brief: "Drop in a spreadsheet of franchise applicants and it decides who gets which territory, and why.",
      date: "2026-10-26",
      type: "app",
      status: "shipped",
      problem: "A franchise business gets more applicants than territories, and the paperwork is messy. Notes contradict each other, several people want the same area, and no two stores can share a postcode. Someone has to decide fairly and explain every decision.",
      summary: "A web app that reads a spreadsheet of applications and territories. The 10 existing stores are already built in. It places each applicant as approve, hold, waitlist or reject, with the reason and next steps. A map shows current stores, their catchment areas and the open spots. You can ask it questions like \"why is this applicant on hold?\" or give it new facts, and it re-runs the whole allocation.",
      extras: [
        { label: "Works without AI", text: "It has a built-in rules mode. If the AI is unavailable or fails, the app still sorts every application using rules written into the code. It tags each one approve, hold, waitlist or reject on its own, without any AI." }
      ],
      howAIHelped: "Claude helped design and build it.",
      tools: ["Vercel", "Claude Code"],
      links: [{ label: "Live MVP", url: "https://franchise-compass-sam-d4ad.vercel.app" }]
    },
    {
      id: "mesa-sports",
      planet: "Mesa Sports",
      title: "Mesa Sports",
      brief: "Find people to play with, get a court booked, and run tournaments, all in one app.",
      date: "2026-10-14",
      type: "app",
      status: "shipped",
      problem: "Casual sport in a big community runs on group chats. Someone has to find players, someone has to ask for a court, and nobody keeps score or knows who owes what for the rented equipment.",
      summary: "A web app for around 160 people. Sign in with Google, post a game, and others join it. The captain requests a court, and the booking team can approve it, propose another time or reject it. After the game the captain marks who showed up, and any extra charges, like equipment rental, are split between those people. Organisers can also run tournaments with live results and a leaderboard that pits groups against each other. It's now rolled out across PGP Cohort 4 at Mesa School of Business and is the cohort's official sports app.",
      howAIHelped: "Claude worked out the flow with me, built and deployed the app, and helped run a real tournament on it.",
      tools: ["Next.js", "Vercel", "Google sign-in", "Claude Code"],
      links: [
        { label: "Live app", url: "https://mesa-sports.vercel.app" },
        { label: "GitHub", url: "https://github.com/semaltikachhabra-cell/mesa-sports" }
      ]
    },
    {
      id: "third-man-view",
      planet: "Third Man",
      title: "Third Man View",
      brief: "Live cricket squad data in, an AI match brief out.",
      date: "2026-10-13",
      type: "app",
      status: "shipped",
      problem: "A cricket newsletter writer with 2,400 subscribers spends one and a half to three hours before every match digging up the squads, each player's recent form, the venue's history and the head-to-head record. The goal: do that research automatically and hand back a brief ready to paste into the newsletter.",
      summary: "You enter a match, either an ID or two team names plus the format. The app pulls live squad and scorecard data, then Gemini writes the brief: a form summary for every player over their last five innings, the three most relevant venue trends, the head-to-head record, and a predicted playing XI with a one-line reason for each pick. One button copies it for the newsletter, and another exports it as Markdown. If the live data or the AI isn't available, it says so plainly instead of making something up.",
      howAIHelped: "Claude built the whole app, including a fallback that tries other Gemini models when one is busy.",
      learned: "Never pass stand-in data off as real. I removed my sample-data fallback so the app fails loudly.",
      tools: ["Next.js", "TypeScript", "Gemini", "Vercel", "GitHub"],
      links: [
        { label: "Live app", url: "https://third-man-view-five.vercel.app" },
        { label: "GitHub", url: "https://github.com/semaltikachhabra-cell/third-man-view" }
      ]
    },
    {
      id: "aangan-enquiry-agent",
      planet: "Aangan",
      title: "Aangan Enquiry Voice Agent",
      brief: "A voice agent that answers enquiry calls at any hour and passes the good ones to a designer, fully briefed.",
      date: "2026-10-09",
      type: "automation",
      status: "shipped",
      problem: "A small interior design studio gets about 200 enquiries a month. Two front-desk staff cover 10am to 7pm, a third of enquiries arrive outside those hours, and almost half get no reply within 48 hours. An enquiry answered within an hour converts four times better. The brief: answer every call within five minutes, day or night, and give designers the worthwhile ones with everything already asked.",
      summary: "A voice agent for incoming calls. It answers instantly at any hour and asks what a designer would ask: name, callback number, project type, location, size, budget, timeline and site status. It can quote an indicative price per square foot, taken only from the studio's own price guide and always flagged as an estimate. It marks the enquiry as worth a designer's time or not, and sends the designer a summary on Telegram so nobody repeats questions. A dashboard lists every enquiry. You can try a call in your browser with your microphone.",
      howAIHelped: "Claude built the call flow, fixed how it captures phone numbers (digits said as words, pauses, country codes) and tested live calls end to end.",
      learned: "Speech recognition chops a number into pieces at every pause. Give the caller longer to talk, stitch the pieces together, and stop asking after two tries.",
      tools: ["Vercel", "Vaani", "Telegram", "Claude Code"],
      links: [{ label: "Live agent", url: "https://aangan-enquiry-agent-nu.vercel.app" }]
    },
    {
      id: "kargo-hiring-dashboard",
      planet: "Kargo",
      title: "Kargo Hiring Dashboard",
      brief: "Blind CV screening: strip the names, score, rank, draft the email.",
      date: "2026-10-01",
      type: "app",
      status: "shipped",
      problem: "A logistics software company had two product roles open, 60 CVs and no offers after 11 weeks. The founder was screening on gut feel, with no written criteria. The brief: replace gut feel with a scoring rubric built from what the company's best past hires actually had, and keep the founder in charge of every decision.",
      summary: "Upload a CV and pick the role, Product Manager or Senior PM. The app separates out the name and contact details and keeps them private, so the AI never sees them. Gemini scores each candidate against that role's rubric, with a score and a one-line reason for every criterion. Candidates are ranked. The top ones get a three-sentence interview brief and an invite draft, and everyone else gets a personalised, polite rejection draft. Nothing is sent until the founder clicks Send.",
      howAIHelped: "Claude built the app and tested it on seven past-hire CVs. The ranking matched the company's real outcomes, with the five strongest hires on top.",
      learned: "An invite needs a top-five rank and a score of 50 or more, so a small pool doesn't invite weak fits.",
      tools: ["Next.js", "Gemini", "Vercel", "GitHub", "Resend"],
      links: [
        { label: "Live app", url: "https://kargo-hiring-dashboard-sam-d4ad.vercel.app" },
        { label: "GitHub", url: "https://github.com/semaltikachhabra-cell/kargo-hiring-dashboard" }
      ]
    },
    {
      id: "study-desk",
      planet: "Study Desk",
      title: "Study Desk",
      brief: "My whole term in one dashboard, refreshed every morning.",
      date: "2026-09-26",
      type: "automation",
      status: "shipped",
      problem: "A student's term is scattered across a learning portal, email, a calendar and a pile of class recordings. Deadlines get missed, attendance quietly slides toward the cut-off, and nobody has time to rewatch lectures.",
      summary: "A personal dashboard that pulls it all into one place. Every morning an automated brief reads the learning portal, Gmail and Calendar, then updates a to-do list of deadlines, flags anything that changed, and tracks attendance per subject with colour-coded warnings. A nightly job turns class recordings into written notes, filed by subject, and each subject can be exported as a PDF. It's a private tool, so there's no public link.",
      howAIHelped: "Claude built the dashboard, the morning routine and the recording-to-notes pipeline, and reset everything for the new term.",
      learned: "A scheduled job that stops on an approval prompt blocks every run after it. Set the save step to always allow.",
      tools: ["Claude Routines", "Gmail", "Google Calendar", "Whisper", "Claude Artifacts"],
      links: []
    },
    {
      id: "trip-decider",
      planet: "Trip Decider",
      title: "Group Trip Decider",
      brief: "Five friends, one AI, no group-chat arguments.",
      date: "2026-09-26",
      type: "app",
      status: "shipped",
      problem: "Five friends sent 1,200 messages about a trip and still had no plan. A form got answers from only three of them, and a poll fell apart when two people changed their votes. The ask: one link where everyone shares their preferences, and the best trip options back, including where each person stands on each one.",
      summary: "The organiser creates a trip and shares one link. Each friend fills in a short form: budget, free dates, trip length, the vibe they want and their hard no's. Fixed rules run first. The lowest budget sets the cap, only dates everyone can make survive, and anything someone vetoed is dropped. Then Gemini ranks what's left and explains how each option fits each person. You get three options, a table of who stands where on each one, and a recommendation. It also shows who hasn't answered yet. The AI recommends and the group decides.",
      howAIHelped: "Claude built the app, connected Gemini and drew a diagram of how the pieces fit together.",
      learned: "Run the cheap rule checks before the AI. They catch impossible trips before the model is even asked.",
      tools: ["Gemini", "Supabase", "Vercel", "Claude Code"],
      links: [{ label: "Live app", url: "https://trip-decider-tau.vercel.app" }]
    },
    {
      id: "linkedin-agent",
      planet: "LinkedIn Agent",
      title: "LinkedIn Agent",
      brief: "Posts in my voice, planned, drafted and tracked.",
      date: "2026-09-23",
      type: "automation",
      status: "in-progress",
      problem: "Posting on LinkedIn every week is hard. You stare at a blank box, forget what happened that week, and never check what actually worked. I wanted a system that does the drafting and the tracking while the stories stay mine.",
      summary: "A Claude skill plus a weekly routine for LinkedIn posts. It keeps a bank of topics and asks follow-up questions to dig out the real story. It drafts the post in my own voice, suggests a visual and checks the copy. Each week it prepares a draft, and I approve it before anything goes live. A tracking sheet logs every post's link, numbers and a short reflection, so I can see what lands.",
      howAIHelped: "Claude turned my stories into drafts, kept the tracking sheet current and analysed which posts reached the most people.",
      learned: "Posts built on something I actually saw in the real world reached the most people.",
      tools: ["Claude Skills", "Google Sheets", "Scheduled tasks"],
      links: []
    },
    {
      id: "catalog-qa-bot",
      planet: "Tata 1mg Bot",
      title: "Tata 1mg Product Discovery Assistant",
      brief: "A chatbot for Tata 1mg's product catalog that admits when it doesn't know.",
      date: "2026-09-23",
      type: "app",
      status: "shipped",
      problem: "Tata 1mg is an Indian online pharmacy and health marketplace. Its shoppers want quick answers: which vitamins are under a budget, how two products compare, how big a pack is. A chatbot for this has to answer from the real catalog and say so when it doesn't know, not invent a product.",
      summary: "A product-discovery chatbot on Dify, grounded in a Tata 1mg product catalog loaded as its knowledge base. You can ask it to filter by price and rating (\"vitamin products under ₹500 rated above 4.0\"), look up a product by its code (give it 1MG0021 and it returns the price, rating and pack size), compare two products side by side, or list products by form, such as capsules. It answers only from the catalog, so if a product isn't there it says it couldn't find it. It has a public chat link.",
      howAIHelped: "Claude found why the live bot kept failing and fixed it, and wrote a test set with one question per skill, including a deliberate trap for made-up products.",
      learned: "A bot has several parts that each use a model. Switching the chat model wasn't enough: the search and reranking steps were still running on a free trial that had run out.",
      tools: ["Dify", "Gemini"],
      links: [{ label: "Try the bot", url: "https://udify.app/chat/ahvHLTswWn9k8y1C" }]
    }
  ]
};
