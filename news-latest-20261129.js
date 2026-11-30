(function () {
  const latestUpdates = [
    {
      source: "The Guardian",
      date: "2026-11-29",
      displayDate: "November 29, 2026",
      category: "ai-general-news",
      companies: ["OpenAI", "Anthropic"],
      title: "The Guardian: Mathematicians Reconsider Their Work After a Surge of AI-Assisted Proofs",
      url: "https://www.theguardian.com/science/2026/nov/29/mathematicians-finding-meaning-amid-ai-solutions",
      summary: "The Guardian reports that leading mathematicians are reassessing how their field values proofs as AI-assisted systems produce large volumes of formal results. Researchers described an important continuing role for experts: checking difficult claims, extracting understandable ideas from machine-generated proofs, sharing mathematical knowledge, and deciding which forms of human reasoning society should preserve."
    },
    {
      source: "Financial Times",
      date: "2026-11-28",
      displayDate: "November 28, 2026",
      category: "ai-general-news",
      companies: ["Google"],
      title: "FT: DeepMind Chief Links Faster Gemini Progress to AI-Assisted Self-Improvement",
      url: "https://www.ft.com/content/f39caa56-dcac-4a01-83d2-64979e5709b1",
      summary: "The Financial Times reports that Google DeepMind chief Koray Kavukcuoglu attributed recent Gemini capability gains and a faster release pace to advances in recursive self-improvement, while saying Google would not fully remove human oversight. This is Kavukcuoglu's characterization of AI-assisted development, not independent proof of a fully autonomous system improving itself without people in the loop."
    }
  ];

  const existingItems = Array.isArray(window.newsFeed) ? window.newsFeed : [];
  const existingKeys = new Set(existingItems.map((item) => item && (item.url || item.title)).filter(Boolean));
  window.newsFeed = [...latestUpdates.filter((item) => !existingKeys.has(item.url || item.title)), ...existingItems];
})();
