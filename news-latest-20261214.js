(function () {
  const latestUpdates = [
    {
      source: "TechCrunch",
      date: "2026-12-14",
      displayDate: "December 14, 2026",
      category: "ai-general-news",
      companies: ["OpenAI"],
      title: "OpenAI's Skydive Combines Voice and Fast Computer Control",
      url: "https://techcrunch.com/2026/12/14/openais-skydive-offers-high-speed-voice-controlled-computer-use/",
      summary: "TechCrunch reports that OpenAI launched Skydive in the ChatGPT desktop app for low-latency voice control of computer tasks. OpenAI says its fastest mode can click up to 300 times per minute and uses a two-stage real-time safety system, but the feature is limited to Pro users and is compute-intensive: TechCrunch reports roughly five weekly hours on the $100 plan or 25 on the $500 plan before exhausting the allowance."
    },
    {
      source: "TIME",
      date: "2026-12-14",
      displayDate: "December 14, 2026",
      category: "ai-general-news",
      companies: ["Google", "OpenAI", "Shopify"],
      title: "AI Shopping Growth Raises Trust and Recommendation-Manipulation Risks",
      url: "https://time.com/article/2026/12/14/ai-shopping-holidays-2026/",
      summary: "TIME examines growing use of AI-assisted shopping and how brands can influence recommendations with self-serving web content. Experts recommend checking cited sources and independent reviews; the reported traffic and order-growth figures come from Adobe and Shopify, while TIME says there is not substantial evidence that chatbot ads are changing rankings in favor of advertisers."
    },
    {
      source: "TechCrunch",
      date: "2026-12-14",
      displayDate: "December 14, 2026",
      category: "ai-general-news",
      companies: ["Google"],
      title: "Google Launches a Consumer Gemini Agent Across Apps and the Web",
      url: "https://techcrunch.com/2026/12/14/googles-new-gemini-agent-takes-on-muse-and-instinct/",
      summary: "TechCrunch reports that Google's new Gemini Agent keeps one ongoing conversation, works across connected Google apps and the web, can continue tasks in the background, and can call businesses or place orders in supported flows. The rollout starts in the U.S., Canada, Australia, and South Korea across major platforms; individual connectors, purchasing, calling, plans, and regions have narrower limits."
    },
    {
      source: "TechCrunch",
      date: "2026-12-14",
      displayDate: "December 14, 2026",
      category: "mythos-news",
      companies: ["Microsoft"],
      title: "AI-Powered Hacking Tool Exploits Unpatched Government Websites",
      url: "https://techcrunch.com/2026/12/14/a-fresh-wave-of-ai-led-hacks-hit-dozens-of-u-s-government-websites/",
      summary: "TechCrunch reports that attackers used the Artex AI-powered hacking tool to mass-exploit an emergency-patched Microsoft web-server vulnerability, with researchers identifying at least 80 targeted government systems. The attackers' identities remain unknown, researchers inferred targets from exposed Artex systems, and unpatched infrastructure rather than AI alone enabled the breaches."
    }
  ];

  const existingItems = Array.isArray(window.newsFeed) ? window.newsFeed : [];
  const existingKeys = new Set(existingItems.map((item) => item && (item.url || item.title)).filter(Boolean));
  window.newsFeed = [...latestUpdates.filter((item) => !existingKeys.has(item.url || item.title)), ...existingItems];
})();
