(function () {
  const latestUpdates = [
    {
      source: "Visual Studio Code",
      date: "2026-12-15",
      displayDate: "December 15, 2026",
      category: "ai-general-news",
      companies: ["Microsoft", "GitHub"],
      title: "VS Code 1.151 Makes Remote Agent Continuity Generally Available",
      url: "https://code.visualstudio.com/updates/v1_151",
      summary: "Visual Studio Code 1.151 makes GitHub environments generally available so a shared development machine can continue agent sessions across Copilot experiences. The release also adds Preview automations that can run scheduled tasks without a connected client, Preview programmatic tool calling, and agent-assisted testing, while Apple-container support and custom-agent handoffs remain Experimental; the host machine must stay online for remote sessions and awake for background tasks."
    },
    {
      source: "Anthropic",
      date: "2026-12-15",
      displayDate: "December 15, 2026",
      category: "ai-general-news",
      companies: ["Anthropic"],
      title: "Anthropic Resets Its Economic Index with Monthly AI-Usage Data",
      url: "https://www.anthropic.com/research/economic-index-data-release-december-2026",
      summary: "Anthropic's December Economic Index release starts monthly datasets for Claude Chat and Cowork, its first-party API, and Claude Code. It reports broader task coverage and a shift in Claude Code sessions toward documents, reports, and analysis, but Anthropic says rebuilt sampling, classification, filtering, and geography pipelines make this a fresh baseline rather than a direct continuation of its earlier reports."
    },
    {
      source: "Axios",
      date: "2026-12-15",
      displayDate: "December 15, 2026",
      category: "mythos-news",
      companies: ["OpenAI"],
      title: "OpenAI Proposes New U.S. and International AI Regulators",
      url: "https://www.axios.com/2026/12/15/exclusive-openai-pitches-new-federal-global-ai-agencies",
      summary: "Axios reports that OpenAI is advocating U.S. and international agencies that would set capability checkpoints, inspect systems directly or through independent evaluators, and require risk remediation. These are company policy proposals, not enacted rules; Axios also discloses a content-licensing and technology agreement with OpenAI."
    }
  ];

  const existingItems = Array.isArray(window.newsFeed) ? window.newsFeed : [];
  const existingKeys = new Set(existingItems.map((item) => item && (item.url || item.title)).filter(Boolean));
  window.newsFeed = [...latestUpdates.filter((item) => !existingKeys.has(item.url || item.title)), ...existingItems];
})();
