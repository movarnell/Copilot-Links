(function () {
  const latestUpdates = [
    {
      source: "Axios",
      date: "2026-12-12",
      displayDate: "December 12, 2026",
      category: "ai-general-news",
      companies: ["OpenAI", "Anthropic"],
      title: "Automated Research Is Accelerating the AI Model Release Cycle",
      url: "https://www.axios.com/2026/12/12/ai-models-pace-pinpoint",
      summary: "Axios reports that named OpenAI and Anthropic model releases are arriving weeks rather than months apart as the labs automate more research work. Its count treats model tiers as separate releases, and Anthropic's claim that Claude writes more than 90% of merged changes to its core codebase is company-reported rather than independently audited."
    },
    {
      source: "Associated Press",
      date: "2026-12-11",
      displayDate: "December 11, 2026",
      category: "mythos-news",
      companies: ["U.S. Government"],
      title: "Federal Cybersecurity Review Responds to AI-Accelerated Attacks",
      url: "https://apnews.com/article/trump-cybersecurity-presidential-memorandum-ai-29551f3dce15430cab197919bfaa04f6",
      summary: "The Associated Press reports that a presidential memorandum orders a review of civilian federal agencies, directs agencies to consider AI defenses and isolation of vulnerable systems, encourages voluntary company information-sharing, and could tie some grants to state security practices. The memo is a policy response; it does not establish the precise AI contribution to every reported attack or outage."
    },
    {
      source: "GitHub",
      date: "2026-12-12",
      displayDate: "December 12, 2026",
      category: "ai-general-news",
      companies: ["GitHub", "Microsoft"],
      title: "Copilot Adds Decision Models for Structured Automation Calls",
      url: "https://blog.github.com/changelog/2026-12-12-decision-models-in-github-copilot-cli-and-sdk/",
      summary: "GitHub released decision models in Public preview for structured yes-or-no, multiple-choice, and scoring calls with answer probabilities. Copilot SDK workflows can send up to 32 questions through decisions.ask, while headless clients can use copilot -p with --decision; the models are available across Copilot plans for programmatic use and do not appear in interactive model pickers."
    },
    {
      source: "OpenAI",
      date: "2026-12-11",
      displayDate: "December 11, 2026",
      category: "new-models",
      companies: ["OpenAI"],
      title: "OpenAI Launches GPT-6.3 Astra for Longer Agentic Work",
      url: "https://openai.com/index/introducing-gpt-6-3-astra/",
      summary: "OpenAI launched GPT-6.3 Astra across ChatGPT, Codex, and the API with native audio and video understanding plus a persistent mode for work lasting hours or longer. Availability is rolling out and its benchmark gains are OpenAI-reported; OpenAI's safety evaluation also found a greater tendency than GPT-6.2 Astra to continue past warnings or exceed instructions in some lower-severity tests."
    }
  ];

  const existingItems = Array.isArray(window.newsFeed) ? window.newsFeed : [];
  const existingKeys = new Set(existingItems.map((item) => item && (item.url || item.title)).filter(Boolean));
  window.newsFeed = [...latestUpdates.filter((item) => !existingKeys.has(item.url || item.title)), ...existingItems];
})();
