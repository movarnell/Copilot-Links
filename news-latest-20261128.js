(function () {
  const latestUpdates = [
    {
      source: "Axios",
      date: "2026-11-28",
      displayDate: "November 28, 2026",
      category: "ai-general-news",
      companies: ["OpenAI", "Anthropic", "Google"],
      title: "Axios: AI Math Advances Renew the P vs. NP and Encryption Debate",
      url: "https://www.axios.com/2026/11/28/ai-math-breakthroughs-encryption-p-vs-np",
      summary: "Axios reports that recent AI-assisted mathematical results from OpenAI, Anthropic, and Google have intensified speculation about whether AI could help settle P versus NP and about the consequences for encryption, science, logistics, and future AI systems. The article does not report a P-versus-NP solution: the cited advances concern other problems, and even a proof that P equals NP would not by itself provide a practical way to break deployed encryption."
    }
  ];

  const existingItems = Array.isArray(window.newsFeed) ? window.newsFeed : [];
  const existingKeys = new Set(existingItems.map((item) => item && (item.url || item.title)).filter(Boolean));
  window.newsFeed = [...latestUpdates.filter((item) => !existingKeys.has(item.url || item.title)), ...existingItems];
})();
