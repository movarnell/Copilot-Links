(function () {
  const latestUpdates = [
    {
      source: "Associated Press",
      date: "2026-11-30",
      displayDate: "November 30, 2026",
      category: "mythos-news",
      companies: ["Canadian Government"],
      title: "Canada Reports Suspected AI-Assisted Government-Network Intrusion",
      url: "https://apnews.com/article/6414f4539cba0da4da2fa724f6e36a37",
      summary: "The Associated Press reports that Canada detected unauthorized network activity apparently involving AI-enabled tools. Officials said a breach found November 25 affected an online export-permit system, which was temporarily shut down and restored, and warned that other services might be taken offline as a precaution. They did not identify the attackers or say whether data was accessed or stolen."
    },
    {
      source: "Associated Press",
      date: "2026-11-30",
      displayDate: "November 30, 2026",
      category: "mythos-news",
      companies: ["Anthropic"],
      title: "Unreleased Claude Models Help Find a Theoretical Lattice-Cryptography Attack",
      url: "https://apnews.com/article/88c9148acb39fb23fc344f0f53cd1596",
      summary: "Anthropic released four papers describing a theoretical, asymptotically faster quantum algorithm for mathematical problems behind two post-quantum encryption standards, and said unreleased Claude models helped find the results. Outside cryptographers reviewed the work, but the attack requires impractically large computation and does not create a present real-world break of deployed encryption."
    },
    {
      source: "TechCrunch",
      date: "2026-11-30",
      displayDate: "November 30, 2026",
      category: "ai-general-news",
      companies: ["OpenAI"],
      title: "GPT-6.2 Astra Links an Anonymous 1808 Sketchbook to Its Likely Artist",
      url: "https://techcrunch.com/2026/11/30/openais-latest-model-cracked-a-historical-mystery-thats-a-warning-for-the-future/",
      summary: "TechCrunch reports that historian Mark Humphries used advance access to GPT-6.2 Astra to investigate an anonymous Canadian sketchbook. The model connected an obscure dissertation footnote to digitized journals in about 20 minutes, and Humphries verified a diary entry describing one image; he then spent roughly three days validating and writing up the finding. This is one verified case, not proof that high-level historical interpretation is automated."
    }
  ];

  const existingItems = Array.isArray(window.newsFeed) ? window.newsFeed : [];
  const existingKeys = new Set(existingItems.map((item) => item && (item.url || item.title)).filter(Boolean));
  window.newsFeed = [...latestUpdates.filter((item) => !existingKeys.has(item.url || item.title)), ...existingItems];
})();
