(function () {
  const latestUpdates = [
    {
      source: "Associated Press",
      date: "2026-12-05",
      displayDate: "December 5, 2026",
      category: "mythos-news",
      companies: ["Anthropic", "OpenAI"],
      title: "Anthropic and OpenAI Models Find Long-Existing Cryptographic Weaknesses",
      url: "https://apnews.com/article/ai-artificial-intelligence-encryption-security-anthropic-openai-bd8ee8d5cfe695f147b2acd85f62b592",
      summary: "The Associated Press reports that unreleased Anthropic and OpenAI models separately found long-existing mathematical weaknesses in cryptography used online. The companies say the findings are not an immediate public threat, have restricted access to the details, tightened model safeguards, shared the work with the U.S. government, and accelerated migration of their own systems toward post-quantum cryptography; no encryption method is reported as broadly broken."
    },
    {
      source: "TechCrunch",
      date: "2026-12-05",
      displayDate: "December 5, 2026",
      category: "ai-general-news",
      companies: ["YouTube"],
      title: "YouTube Will Exclude Fully AI-Generated Music from Subscription Payouts",
      url: "https://techcrunch.com/2026/12/05/youtube-says-its-cutting-off-fully-ai-tracks-from-subscription-payouts/",
      summary: "TechCrunch reports that YouTube will exclude fully AI-generated music from artist subscription-revenue payouts and add a tool for artists to find and request removal of songs that simulate their voices. The policy distinguishes fully generated tracks from music containing AI elements and does not announce either a platform ban on AI music or a cutoff from advertising revenue."
    },
    {
      source: "TechCrunch",
      date: "2026-12-05",
      displayDate: "December 5, 2026",
      category: "ai-general-news",
      companies: ["Pebble"],
      title: "Pebble Ring Routes Voice Notes into MCP and AI Workflows",
      url: "https://techcrunch.com/2026/12/05/pebbles-75-ring-puts-ai-agents-at-your-fingertips/",
      summary: "TechCrunch reviews Pebble's $75 Index 01 push-to-record ring, which can create notes, reminders, and calendar events; connect to Notion or Obsidian; and route transcriptions through MCP Sandbox, webhooks, plugins, or third-party assistants. Recording requires holding the button, a local speech model is available, offline storage is limited to five minutes, and the battery is not rechargeable."
    }
  ];

  const existingItems = Array.isArray(window.newsFeed) ? window.newsFeed : [];
  const existingKeys = new Set(existingItems.map((item) => item && (item.url || item.title)).filter(Boolean));
  window.newsFeed = [...latestUpdates.filter((item) => !existingKeys.has(item.url || item.title)), ...existingItems];
})();
