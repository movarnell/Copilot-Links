(function () {
  const latestUpdates = [
    {
      source: "Qwen",
      date: "2026-12-04",
      displayDate: "December 4, 2026",
      category: "new-models",
      companies: ["Alibaba", "Qwen"],
      title: "Qwen Releases Open-Weight Qwen4-35B-A3B",
      url: "https://github.com/QwenLM/Qwen4",
      summary: "Qwen released Qwen4-35B-A3B weights through Hugging Face and ModelScope. The multimodal mixture-of-experts model has 35 billion language-model parameters with 3 billion activated per token and a native 1,048,576-token context window; Qwen positions it for long-horizon agentic work, coding, and local or self-hosted deployment, while its performance claims remain vendor-reported."
    },
    {
      source: "MiniMax",
      date: "2026-12-04",
      displayDate: "December 4, 2026",
      category: "new-models",
      companies: ["MiniMax"],
      title: "MiniMax Launches M4 for Long-Horizon Coding and Creative Work",
      url: "https://www.minimax.io/blog/m4",
      summary: "MiniMax introduced M4, a natively multimodal model with 2.74 trillion total parameters, 66 billion active parameters per token, and a 1-million-token context window. It is available through MiniMax's API, M Plan, and MiniMax Code; the company says it plans to release model weights after internal and third-party safety evaluations, so the weights are not yet available and no release date or license is confirmed."
    },
    {
      source: "TechCrunch",
      date: "2026-12-03",
      displayDate: "December 3, 2026",
      category: "ai-general-news",
      companies: ["Emergent", "Google", "Replit"],
      title: "Vibe-Coding Platforms Extend Their Agents Into Ad Campaigns",
      url: "https://techcrunch.com/2026/12/03/vibe-coding-startups-look-to-advertising-for-growth-but-spam-risks-loom/",
      summary: "TechCrunch reports that Emergent launched an agent that creates, runs, and optimizes Google Ads campaigns after Replit added a similar integration. Emergent's tool initially works only for sites and apps built on its platform, and the company says it scans projects for phishing, impersonation, and policy violations; the report also warns that easier automated promotion could amplify low-quality sites, spam, fraud, and wasted ad spending."
    }
  ];

  const existingItems = Array.isArray(window.newsFeed) ? window.newsFeed : [];
  const existingKeys = new Set(existingItems.map((item) => item && (item.url || item.title)).filter(Boolean));
  window.newsFeed = [...latestUpdates.filter((item) => !existingKeys.has(item.url || item.title)), ...existingItems];
})();
