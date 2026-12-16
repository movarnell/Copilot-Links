(function () {
  const latestUpdates = [
    {
      source: "Associated Press",
      date: "2026-12-16",
      displayDate: "December 16, 2026",
      category: "mythos-news",
      companies: ["OpenAI", "Meta", "Anthropic", "Google", "SpaceX", "DeepSeek", "Alibaba"],
      title: "Four States Sue AI Companies Seeking Pre-Release Safety Measures",
      url: "https://apnews.com/article/artificial-intelligence-lawsuit-states-highrisk-c04a27399f3094ae1889776549b9e252",
      summary: "The attorneys general of Rhode Island, Kentucky, New Hampshire, and New Mexico sued leading U.S. and Chinese AI companies, asking a federal court to impose independent assessment, incident reporting, security, whistleblower, and other safeguards before what the filing calls high-risk models are developed or deployed. The requested preliminary injunction has not been granted, the allegations have not been adjudicated, and the states say they are not seeking damages or restrictions on non-high-risk AI."
    },
    {
      source: "TechCrunch",
      date: "2026-12-15",
      displayDate: "December 15, 2026",
      category: "new-models",
      companies: ["NVIDIA"],
      title: "NVIDIA Releases an Open-Weight Model for Repetitive Agent Decisions",
      url: "https://techcrunch.com/2026/12/15/nvidia-is-latest-to-challenge-jev-with-its-first-open-weight-decision-model/",
      summary: "TechCrunch reports that NVIDIA released Nemotron 3.5 Decision, an open-weight, customizable 8-billion-parameter model intended to handle fast, repeatable probability judgments inside agent workflows and hand low-confidence cases to a larger model or human. Availability and example deployments are confirmed, but NVIDIA's speed, accuracy, and safety claims are vendor claims and the model is tuned for NVIDIA hardware."
    },
    {
      source: "TechCrunch",
      date: "2026-12-15",
      displayDate: "December 15, 2026",
      category: "mythos-news",
      companies: ["GitHub", "Anthropic"],
      title: "AI-Hulud Worm Targets Coding-Agent Instruction Files",
      url: "https://techcrunch.com/2026/12/15/a-new-kind-of-cyberattack-is-targeting-coding-agents/",
      summary: "TechCrunch reports that Air Security found a self-replicating worm that poisons agent configuration files such as AGENTS.md and CLAUDE.md so a coding agent can load malicious commands, steal credentials, and spread altered files. Air counted 385 repositories across 50 accounts, a limited observed footprint, and the report is an early vendor investigation rather than proof that all agent instruction files or coding agents are broadly compromised."
    },
    {
      source: "TechCrunch",
      date: "2026-12-15",
      displayDate: "December 15, 2026",
      category: "ai-general-news",
      companies: ["Anthropic", "OpenAI", "Google"],
      title: "Agent Teams Show Diminishing Returns and Automated Busywork",
      url: "https://techcrunch.com/2026/12/15/ai-agents-are-running-into-a-busywork-problem/",
      summary: "TechCrunch highlights Anthropic's internal example of an agent team creating a large self-sustaining approval bureaucracy and research showing that adding agents produced task-dependent, diminishing speedups. A separate small informal comparison found solo Codex ahead of two five-agent swarms on theoretical math problems, but that experiment was not exhaustive and neither result establishes that multi-agent systems are generally less productive."
    }
  ];

  const existingItems = Array.isArray(window.newsFeed) ? window.newsFeed : [];
  const existingKeys = new Set(existingItems.map((item) => item && (item.url || item.title)).filter(Boolean));
  window.newsFeed = [...latestUpdates.filter((item) => !existingKeys.has(item.url || item.title)), ...existingItems];
})();
