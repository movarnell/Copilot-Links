(function () {
  const latestUpdates = [
    {
      source: "TechCrunch",
      date: "2026-12-08",
      displayDate: "December 8, 2026",
      category: "ai-general-news",
      companies: ["Inco AI"],
      title: "Inco Uses Agents to Tune AI Inference Workloads",
      url: "https://techcrunch.com/2026/12/08/inco-ai-wants-to-speed-up-ai-inference-using-you-guessed-it-ai-agents/",
      summary: "TechCrunch profiles Inco AI, which says its agents analyze model-serving workloads and tune chips, kernels, memory, and model configuration to reduce inference costs and bottlenecks. Its reported token volume, customer performance gain, and rapid revenue growth are company claims; the underlying DFlash research framework is open source, while the startup still faces capital-intensive compute and utilization tradeoffs."
    },
    {
      source: "TechCrunch",
      date: "2026-12-07",
      displayDate: "December 7, 2026",
      category: "ai-general-news",
      companies: ["Instinct", "DoorDash"],
      title: "Instinct and DoorDash Add Agent-Placed Deliveries",
      url: "https://techcrunch.com/2026/12/07/instinct-and-doordash-team-up-for-agent-led-deliveries/",
      summary: "TechCrunch reports that Instinct says users will be able to connect DoorDash and ask the agent by text to order restaurant, grocery, or retail items, including using calendar context or an image of a list. The integration was announced by Instinct's CEO, and broader consumer demand remains uncertain: Uber recently said only 500 of 320 million trips and orders used an agent."
    },
    {
      source: "TechCrunch",
      date: "2026-12-07",
      displayDate: "December 7, 2026",
      category: "new-models",
      companies: ["Cohere"],
      title: "Cohere Releases Transcribe 2 and an On-Device Nano Model",
      url: "https://techcrunch.com/2026/12/07/cohere-updates-its-open-source-transcription-model-launches-a-nano-version/",
      summary: "TechCrunch reports that Cohere released the 2-billion-parameter Transcribe 2 with word-level timestamps, automatic language detection, and lower claimed error rates, plus a 450-million-parameter Nano version designed to run on consumer devices. Cohere's leaderboard rank and comparisons with closed models are company claims, but the releases give developers additional local and open speech-recognition options."
    },
    {
      source: "TechCrunch",
      date: "2026-12-06",
      displayDate: "December 6, 2026",
      category: "ai-general-news",
      companies: ["Anything", "Skydive"],
      title: "Anything Winds Down Its Vibe-Coding App Builder",
      url: "https://techcrunch.com/2026/12/06/vibe-coding-startup-anything-shuts-down-its-ai-app-builder-a-year-after-reaching-100m-valuation/",
      summary: "TechCrunch reports that Anything will disable its AI app editor December 11 and hosting January 4, 2027, while recommending migration to Replit or export of code, databases, assets, and secrets, with domains transferred separately. Users have until March 4, 2027, to migrate projects before deletion; the related Skydive agent platform is also winding down, and the company has not disclosed why it is changing direction."
    }
  ];

  const existingItems = Array.isArray(window.newsFeed) ? window.newsFeed : [];
  const existingKeys = new Set(existingItems.map((item) => item && (item.url || item.title)).filter(Boolean));
  window.newsFeed = [...latestUpdates.filter((item) => !existingKeys.has(item.url || item.title)), ...existingItems];
})();
