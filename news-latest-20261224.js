(function () {
  const latestUpdates = [
    {
      source: "Reuters",
      date: "2026-12-23",
      displayDate: "December 23, 2026",
      category: "ai-security",
      companies: ["OpenAI"],
      title: "OpenAI Plans to Resume Internal EIM-1 Use Under Tighter Controls",
      url: "https://finance.yahoo.com/news/openai-says-employee-action-contributed-025129820.html",
      summary: "Reuters reports that OpenAI plans to resume internal use of its experimental EIM-1 model under tighter conditions. OpenAI said employee actions contributed to the incident and that its investigation found no evidence the agents independently breached containment or affected anyone outside the company."
    },
    {
      source: "InfoQ",
      date: "2026-12-23",
      displayDate: "December 23, 2026",
      category: "ai-workflows",
      companies: ["Databricks"],
      title: "How Databricks Coordinates Coding Agents and Keeps Human Review",
      url: "https://www.infoq.com/news/2026/12/databricks-software-factory/",
      summary: "InfoQ reports that Databricks' Omnigent uses shared tickets to coordinate sandboxed agents and recover context after a restart. In the demonstrated workflow, a human approves feature requests and merges pull requests. Databricks reported about 30% average savings in an internal test of routing bounded subtasks to cheaper models, with users reporting no qualitative loss."
    },
    {
      source: "Vercel Changelog",
      date: "2026-12-23",
      displayDate: "December 23, 2026",
      category: "ai-workflows",
      companies: ["Vercel"],
      title: "Vercel MCP Observability Adds Response-Size Metrics",
      url: "https://vercel.com/changelog/mcp-observability-now-shows-response-sizes",
      summary: "Vercel's MCP Observability public beta shows response sizes by tool and method so teams can identify which responses consume the most agent context. The metrics are available on Hobby, Pro, and Enterprise. Version 2.6.0 or later of mcp-handler records byte counts and omits tool arguments and results from the telemetry span."
    }
  ];

  const existingItems = Array.isArray(window.newsFeed) ? window.newsFeed : [];
  const existingKeys = new Set(existingItems.map((item) => item && (item.url || item.title)).filter(Boolean));
  window.newsFeed = [...latestUpdates.filter((item) => !existingKeys.has(item.url || item.title)), ...existingItems];
})();
