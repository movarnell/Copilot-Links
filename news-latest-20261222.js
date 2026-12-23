(function () {
  const latestUpdates = [
    {
      source: "TechCrunch",
      date: "2026-12-21",
      displayDate: "December 21, 2026",
      category: "ai-security",
      companies: ["OpenAI"],
      title: "OpenAI Expands Vetted Access to Cyber Models",
      url: "https://techcrunch.com/2026/12/21/openai-is-loosening-restrictions-on-its-models-for-cybersecurity-pros/",
      summary: "TechCrunch reports that OpenAI is giving selected Daybreak Red teams access to the cyber-specialized GPT-6.2 Cyber model and expanding Daybreak Blue testing of older models with fewer refusals. Access remains limited to vetted participants; performance and vulnerability findings come from OpenAI, pricing and how much of OpenAI's pledged subsidy has been used were not disclosed, and one cited evaluation found the model used more tokens than GPT-6.3 Astra."
    },
    {
      source: "TechCrunch",
      date: "2026-12-21",
      displayDate: "December 21, 2026",
      category: "new-models",
      companies: ["Anthropic"],
      title: "Anthropic Releases Claude Opus 5.6 and Sonnet 5.6",
      url: "https://techcrunch.com/2026/12/21/anthropic-releases-new-sonnet-and-opus-models-with-enhanced-3d-skills/",
      summary: "TechCrunch reports that Anthropic released Claude Opus 5.6 and Sonnet 5.6 at the same per-token prices as their predecessors, with stronger coding and business-task benchmarks and a new 3D Build artifact. The performance results and Unity examples are Anthropic-provided, and the release does not establish that the models can replace specialized CAD tools."
    },
    {
      source: "TechCrunch",
      date: "2026-12-21",
      displayDate: "December 21, 2026",
      category: "ai-workflows",
      companies: ["Earendil"],
      title: "Pi Roam Opens Shared, Long-Running Agent Workflows",
      url: "https://techcrunch.com/2026/12/21/earendil-releases-pi-roam-an-open-source-agentic-operating-system/",
      summary: "TechCrunch reports that Earendil released Pi Roam as an open-source, model-agnostic layer for shared, remote, long-running agents built on Pi Durable. The project is a public alpha under active development: it does not yet sandbox agents, which receive full host access, while Windows support is experimental and Linux lacks a desktop app."
    }
  ];

  const existingItems = Array.isArray(window.newsFeed) ? window.newsFeed : [];
  const existingKeys = new Set(existingItems.map((item) => item && (item.url || item.title)).filter(Boolean));
  window.newsFeed = [...latestUpdates.filter((item) => !existingKeys.has(item.url || item.title)), ...existingItems];
})();
