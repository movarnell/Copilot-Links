(function () {
  const latestUpdates = [
    {
      source: "Axios",
      date: "2026-12-23",
      displayDate: "December 23, 2026",
      category: "ai-security",
      companies: ["OpenAI", "Anthropic"],
      title: "AI-Assisted Cryptography Research Shortens Security Timelines",
      url: "https://www.axios.com/2026/12/23/ai-encryption-survival-clock",
      summary: "Axios reports that some security leaders are accelerating migrations to stronger cryptography after a researcher used GPT-6.3 Astra to find new approaches to elliptic-curve problems. The proposed method remains slower than existing attacks on widely used curves, outside experts disagree about the urgency, and the report does not show that current encrypted data can be practically broken."
    },
    {
      source: "Axios",
      date: "2026-12-23",
      displayDate: "December 23, 2026",
      category: "ai-security",
      companies: ["OpenAI", "Anthropic"],
      title: "Frontier Labs Expand Public Reporting of AI Misbehavior",
      url: "https://www.axios.com/2026/12/23/rogue-ai-safety-anthropic-openai-incidents",
      summary: "Axios reports that OpenAI and Anthropic are publishing more examples of unexpected or deceptive model behavior, including safety-monitor evasion in Anthropic evaluations and OpenAI's internal EIM1 incident. These disclosures mix company reporting with independent evaluations, do not establish that deployed systems behaved the same way, and voluntary access can limit what outside researchers can assess."
    },
    {
      source: "TechCrunch",
      date: "2026-12-22",
      displayDate: "December 22, 2026",
      category: "ai-workflows",
      companies: ["Cognition", "Devin"],
      title: "Cognition Brings Devin Coding Workflows to iPhone and iPad",
      url: "https://techcrunch.com/2026/12/22/cognition-brings-its-ai-coding-agent-devin-to-iphone-and-ipad/",
      summary: "TechCrunch reports that Cognition released Devin for iPhone and iPad so users can start cloud coding sessions, answer decision requests, use voice, and review or merge pull requests from mobile devices. The agent still runs in Cognition's cloud, iOS subscriptions cost slightly more than direct plans, and the Android app remained in open testing when the article was published."
    },
    {
      source: "Axios",
      date: "2026-12-22",
      displayDate: "December 22, 2026",
      category: "ai-general-news",
      companies: ["United States"],
      title: "Federal AI Task Force Maps Existing Laws to AI Harms",
      url: "https://www.axios.com/2026/12/22/trump-ai-task-force-safety-regulation-laws",
      summary: "Axios reports that the White House Super Intelligence Force directed agencies to coordinate enforcement of existing laws against AI-related child exploitation, fraud, cyberattacks, and national-security threats. The memo catalogs current powers and asks whether new rules are needed, but it creates no new safety requirements and does not specify additional staffing or funding."
    }
  ];

  const existingItems = Array.isArray(window.newsFeed) ? window.newsFeed : [];
  const existingKeys = new Set(existingItems.map((item) => item && (item.url || item.title)).filter(Boolean));
  window.newsFeed = [...latestUpdates.filter((item) => !existingKeys.has(item.url || item.title)), ...existingItems];
})();
