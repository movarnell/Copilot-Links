(function () {
  const latestUpdates = [
    {
      source: "TechCrunch",
      date: "2026-12-13",
      displayDate: "December 13, 2026",
      category: "ai-general-news",
      companies: ["Anthropic"],
      title: "Anthropic Survey Finds Claude Users Most Often Ask for Safer AI Development",
      url: "https://techcrunch.com/2026/12/13/claude-users-biggest-request-is-ai-safety/",
      summary: "TechCrunch reports that 32% of responses in Anthropic's survey of 490,074 opted-in Claude and Claude Code users asked for safer AI development, while 27% emphasized access. Anthropic says the sample reflects its own user base and voluntary participation, so self-selection and product-user bias make the findings nonrepresentative of the broader public."
    },
    {
      source: "TechCrunch",
      date: "2026-12-13",
      displayDate: "December 13, 2026",
      category: "mythos-news",
      companies: ["Tracebit"],
      title: "Game Decoys Slow Some Offensive AI Agents in Tracebit Tests",
      url: "https://techcrunch.com/2026/12/13/researchers-found-that-video-games-like-tetris-can-hinder-ai-cyberattacks/",
      summary: "TechCrunch reports that Tracebit planted classic-game challenges and promised access keys in an AWS assessment environment. Across Tracebit's tests, offensive agents completed 21% fewer confirmed objectives, took 2.7 times longer, and roughly doubled model spending, while more advanced agents sometimes recognized and ignored the distraction; these are company-reported experimental results, not a general defense guarantee."
    },
    {
      source: "Axios",
      date: "2026-12-13",
      displayDate: "December 13, 2026",
      category: "ai-general-news",
      companies: ["Anthropic"],
      title: "Anthropic's Rise Revives Debate Over AI Concentration and Competition",
      url: "https://www.axios.com/2026/12/13/anthropic-monopoly-ai-race-superintelligence",
      summary: "Axios examines whether frontier-AI safety arguments and Anthropic's broader workplace ambitions could concentrate the supply of advanced intelligence in one company. It also notes ideological opposition and active rivals; a lab merger was discussed only as an idea for consideration, not an announced plan."
    }
  ];

  const existingItems = Array.isArray(window.newsFeed) ? window.newsFeed : [];
  const existingKeys = new Set(existingItems.map((item) => item && (item.url || item.title)).filter(Boolean));
  window.newsFeed = [...latestUpdates.filter((item) => !existingKeys.has(item.url || item.title)), ...existingItems];
})();
