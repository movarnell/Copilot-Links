(function () {
  const latestUpdates = [
    {
      source: "Axios",
      date: "2026-12-17",
      displayDate: "December 17, 2026",
      category: "mythos-news",
      companies: ["OpenAI"],
      title: "GPT-6.3 Astra Tests Expose Privacy Risks in Weak Physical Signals",
      url: "https://www.axios.com/2026/12/17/gpt-astra-lip-reading-shredded-documents-privacy",
      summary: "Axios reports that users are testing GPT-6.3 Astra on tasks such as reconstructing shredded text, reading lips, and inferring passcodes from hand movements, highlighting how information people assume is obscured can remain recoverable. Social-media demonstrations are not controlled evaluations and do not establish consistent accuracy, but the examples are a practical reason to treat recordings, document fragments, and visible gestures as potentially sensitive."
    },
    {
      source: "TechCrunch",
      date: "2026-12-16",
      displayDate: "December 16, 2026",
      category: "new-models",
      companies: ["Google", "Google DeepMind"],
      title: "Google Launches Restricted Gemini Titanium Cyber-Defense Model",
      url: "https://techcrunch.com/2026/12/16/google-launches-titanium-its-first-dedicated-frontier-cyber-model/",
      summary: "TechCrunch reports that Google launched Gemini Titanium for vulnerability discovery, exploit validation, patching, malware analysis, security operations, and AI red teaming. Access is limited to vetted Fairwind Beacon partners, and Google's benchmark and zero-day figures are vendor claims rather than proof of broad real-world effectiveness, even though Google says parts of the work received independent validation."
    },
    {
      source: "Associated Press",
      date: "2026-12-16",
      displayDate: "December 16, 2026",
      category: "ai-general-news",
      companies: ["Anthropic", "Google", "Microsoft", "NVIDIA", "OpenAI", "Walmart"],
      title: "U.S. Launches a Hub to Track AI's Effects on Work",
      url: "https://apnews.com/article/trump-ai-jobs-nvidia-hacks-278819ecc55d96fa621cc0d75a5e80cc",
      summary: "The Associated Press reports that the Labor Department and White House launched an SI Workforce Hub intended to combine government data with company insights about how AI is reshaping jobs. The administration's initial view is that AI is changing work more visibly than eliminating it, but the project is new and that early assessment is not comprehensive evidence about long-term employment, wages, or displacement."
    }
  ];

  const existingItems = Array.isArray(window.newsFeed) ? window.newsFeed : [];
  const existingKeys = new Set(existingItems.map((item) => item && (item.url || item.title)).filter(Boolean));
  window.newsFeed = [...latestUpdates.filter((item) => !existingKeys.has(item.url || item.title)), ...existingItems];
})();
