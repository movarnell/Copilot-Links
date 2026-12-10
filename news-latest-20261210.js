(function () {
  const latestUpdates = [
    {
      source: "Associated Press",
      date: "2026-12-10",
      displayDate: "December 10, 2026",
      category: "mythos-news",
      companies: ["U.S. Department of Labor"],
      title: "Labor Department Investigates AI Attacks on State Unemployment Systems",
      url: "https://apnews.com/article/unemployment-systems-offline-cyberattacks-ai-states-b545275efc95e5df6670ea1ea192e53c",
      summary: "The Associated Press reports that the Labor Department inspector general is coordinating a government investigation into attacks affecting unemployment systems in at least 17 states, with at least seven states taking portals offline. The exact AI techniques, attackers, total losses, and whether every reported outage was related remain unclear."
    },
    {
      source: "TechCrunch",
      date: "2026-12-10",
      displayDate: "December 10, 2026",
      category: "ai-general-news",
      companies: ["Conduct"],
      title: "Conduct Targets the Work Before Enterprise Coding",
      url: "https://techcrunch.com/2026/12/10/palantir-alums-hit-1-35b-valuation-betting-on-what-ai-coding-tools-miss/",
      summary: "TechCrunch reports that Conduct raised $100 million at a $1.35 billion valuation for software that analyzes enterprise code, configuration, documentation, and operational dependencies before changes are made. Conduct can also generate code and tests, but its customer growth, contract values, and rapid-diagnosis results are company-reported and were not independently quantified."
    },
    {
      source: "TechCrunch",
      date: "2026-12-09",
      displayDate: "December 9, 2026",
      category: "ai-general-news",
      companies: ["Anthropic"],
      title: "Claude Explore Lets Teams Reuse Shared Artifacts",
      url: "https://techcrunch.com/2026/12/09/claudes-new-explore-page-will-let-you-find-artifacts-created-by-your-colleagues/",
      summary: "TechCrunch reports that Anthropic launched a beta Claude Explore page for discovering and adapting coworkers' shared artifacts, including documents, dashboards, and small apps. Organization collections respect existing access and require an artifact to be published to Explore; the beta is limited to Team and Enterprise plans, excludes HIPAA-ready organizations and mobile, and is unavailable in the EU and U.K."
    },
    {
      source: "TechCrunch",
      date: "2026-12-09",
      displayDate: "December 9, 2026",
      category: "ai-general-news",
      companies: ["Google"],
      title: "Google Launches Gemini Minis for Delegated Workspace Tasks",
      url: "https://techcrunch.com/2026/12/09/google-launches-gemini-minis-cute-assistants-like-dots-and-muse-meant-to-help-you-with-work/",
      summary: "TechCrunch reports that Google introduced personal and team Gemini Minis for delegated or standing tasks across Workspace and connected tools. Google says personal Minis operate under a user's credentials and granted access, while broader Gemini updates add company-data grounding and manual or automatic model selection; real-world reliability and governance effectiveness remain to be demonstrated."
    }
  ];

  const existingItems = Array.isArray(window.newsFeed) ? window.newsFeed : [];
  const existingKeys = new Set(existingItems.map((item) => item && (item.url || item.title)).filter(Boolean));
  window.newsFeed = [...latestUpdates.filter((item) => !existingKeys.has(item.url || item.title)), ...existingItems];
})();
