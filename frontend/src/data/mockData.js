// ─── Mock Email Variations ─────────────────────────────────────────────────

export const mockEmailVariations = [
  {
    id: 1,
    label: "Variation A",
    badge: "Best Pick",
    subjectLines: [
      "Transform your workflow with [Product] — try it free",
      "The tool 10,000 teams use to move faster",
    ],
    personalizedLine:
      "Hey {{first_name}}, I noticed your team at {{company}} is scaling fast — here's how we can help.",
    body: `Hi {{first_name}},

Growing a business is exciting — but as your team scales, so do the bottlenecks. That's exactly why we built [Product].

[Product] helps teams like {{company}} cut repetitive work by 60%, automate follow-ups, and close more deals without burning out.

Here's what you get:
• Automated lead nurturing that feels personal
• Smart sequences triggered by real behavior
• Analytics that actually tell you what's working

Hundreds of teams moved from chaos to clarity in their first week.

Ready to see it in action? I'd love to give you a personalized 15-minute demo.

👉 Book your free demo → [link]

Talk soon,
[Your Name]`,
  },
  {
    id: 2,
    label: "Variation B",
    badge: null,
    subjectLines: [
      "Quick question for you, {{first_name}}",
      "{{company}} + [Product] = results worth talking about",
    ],
    personalizedLine:
      "Hi {{first_name}}, teams like yours at {{company}} typically see ROI within the first 30 days.",
    body: `Hi {{first_name}},

I'll keep this short — I know your inbox is busy.

We help {{company_type}} companies automate the repetitive parts of their sales and marketing, so your team can focus on what actually drives revenue.

Most of our customers see their first results within a week. No complex setup, no tech headaches.

Worth a 15-minute call to see if we're a fit?

[Schedule time with me →]

Best,
[Your Name]`,
  },
  {
    id: 3,
    label: "Variation C",
    badge: null,
    subjectLines: [
      "Here's what [Product] can do for {{company}}",
      "Saw this and thought of you, {{first_name}}",
    ],
    personalizedLine:
      "{{first_name}}, I came across {{company}} and was impressed — here's something that could add fuel to your growth.",
    body: `Hey {{first_name}},

Saw that {{company}} is doing some interesting work in your space. Really impressive.

I wanted to reach out because we've been helping similar companies unlock a ton of efficiency in how they handle outreach and customer communication.

[Product] is a platform that:
→ Writes your follow-ups for you
→ Tracks every touchpoint automatically
→ Knows the best time to reach each contact

No fluff, just results. Our average customer saves 8+ hours per week.

Would love to show you a live example specific to your industry. 15 minutes?

[Pick a time here →]

Cheers,
[Your Name]`,
  },
];

// ─── Improved Email (Before/After) ─────────────────────────────────────────

export const mockImprovedEmail = (original) => ({
  before: original,
  after: {
    ...original,
    label: `${original.label} (Improved)`,
    subjectLines: [
      `🔥 ${original.subjectLines[0].replace("—", "→")}`,
      original.subjectLines[1] + " [Limited Spots]",
    ],
    personalizedLine:
      original.personalizedLine +
      " Our data shows a 3x higher open rate with this approach.",
    body:
      original.body
        .replace(
          "Ready to see it in action?",
          "⚡ Only 5 demo slots left this week — ready to see it in action?"
        )
        .replace("Talk soon,", "Looking forward to connecting,")
        .replace("Best,", "Warmly,")
        .replace("Cheers,", "To your success,") +
      "\n\nP.S. Reply with \"DEMO\" and I'll personally reach out within the hour.",
  },
});

// ─── CSV Mock Data ──────────────────────────────────────────────────────────

export const mockCsvRows = [
  { id: 1, first_name: "Sarah",  last_name: "Chen",     company: "Vanta Tech",     email: "sarah@vantatech.io",  role: "Head of Marketing" },
  { id: 2, first_name: "Marcus", last_name: "Rivera",   company: "Growly",        email: "m.rivera@growly.co",  role: "CEO" },
  { id: 3, first_name: "Priya",  last_name: "Kapoor",   company: "Nexify AI",     email: "priya@nexifyai.com",  role: "VP Sales" },
  { id: 4, first_name: "James",  last_name: "Okafor",   company: "CloudBase",     email: "james@cloudbase.io",  role: "Product Manager" },
  { id: 5, first_name: "Emma",   last_name: "Thornton", company: "Launchpad HQ",  email: "emma@launchpadhq.co", role: "Founder" },
];

export const mockCsvGeneratedOutputs = [
  {
    rowId: 1,
    subject: "Transform your workflow with [Product] — try it free",
    body: "Hey Sarah, I noticed your team at Vanta Tech is scaling fast — here's how we can help. [Product] helps marketing teams like yours cut repetitive work by 60% and automate follow-ups that actually convert...",
  },
  {
    rowId: 2,
    subject: "Quick question for you, Marcus",
    body: "Hi Marcus, I'll keep this short — I know the Growly team moves fast. We help CEO-led companies automate the repetitive parts of sales so you can focus on what actually drives revenue...",
  },
  {
    rowId: 3,
    subject: "Nexify AI + [Product] = results worth talking about",
    body: "Hi Priya, teams like yours at Nexify AI typically see ROI within the first 30 days. As VP Sales, you'd love how our platform surfaces the contacts most likely to convert this week...",
  },
  {
    rowId: 4,
    subject: "Here's what [Product] can do for CloudBase",
    body: "Hey James, I came across CloudBase and was really impressed with your product direction. I wanted to share how [Product] helps PMs like you close feedback loops across your customer base automatically...",
  },
  {
    rowId: 5,
    subject: "Saw this and thought of you, Emma",
    body: "Hey Emma, founders building at the pace of Launchpad HQ rarely have time for manual outreach. That's why we built [Product] — so you can send high-converting emails without spending hours writing them...",
  },
];

// ─── Simulated API Functions ────────────────────────────────────────────────

export const generateEmails = async (prompt) => {
  await new Promise((res) => setTimeout(res, 2000));
  if (!prompt.trim()) throw new Error("Prompt cannot be empty.");
  // Inject dynamic prompt hint into first variation body
  const enriched = mockEmailVariations.map((v, i) =>
    i === 0
      ? {
          ...v,
          body: `[Generated for: "${prompt.substring(0, 60)}${prompt.length > 60 ? "..." : ""}"]\n\n` + v.body,
        }
      : v
  );
  return enriched;
};

export const improveEmail = async (variation) => {
  await new Promise((res) => setTimeout(res, 1500));
  return mockImprovedEmail(variation);
};

export const generateCsvOutputs = async (rows) => {
  await new Promise((res) => setTimeout(res, 2500));
  return mockCsvGeneratedOutputs.slice(0, rows.length);
};
