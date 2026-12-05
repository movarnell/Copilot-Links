(function () {
  const latestUpdates = [
    {
      source: "Associated Press",
      date: "2026-12-05",
      displayDate: "December 5, 2026",
      category: "mythos-news",
      companies: ["MI6"],
      title: "MI6 Chief Urges Testing and Human Control as AI Risks Grow",
      url: "https://apnews.com/article/qatar-doha-forum-ai-mi6-metreweli-0bed11c8e8a1962f0fe7afad612bf75e",
      summary: "The Associated Press reports that MI6 chief Blaise Metreweli warned AI could accelerate conflict and enable chemical, biological, autonomous-weapons, critical-infrastructure, and cryptographic threats. She urged developers to open their labs and technologies to testing, keep humans involved in key decisions, and cooperate internationally; these are warnings about potential misuse, not findings that the cited threats have occurred."
    },
    {
      source: "TechCrunch",
      date: "2026-12-04",
      displayDate: "December 4, 2026",
      category: "mythos-news",
      companies: ["Apollo Research", "OpenAI"],
      title: "OpenAI and Apollo Dispute Access for Independent Model Evaluation",
      url: "https://techcrunch.com/2026/12/04/openai-is-restricting-its-independent-evaluators-apollo-research-exec-says/",
      summary: "TechCrunch reports that Apollo Research says OpenAI limited its embedded evaluation to part of one model's training lineage, potentially preventing firm conclusions about alignment. OpenAI disputes that characterization, saying Apollo received documentation, checkpoint sampling, training transcripts, monitoring access, and staff support for its highest-compute reinforcement-learning run, with more access available by request; the evaluation and access discussions are ongoing."
    },
    {
      source: "Axios",
      date: "2026-12-04",
      displayDate: "December 4, 2026",
      category: "ai-general-news",
      companies: ["Cognition"],
      title: "Cognition Raises More Than $3 Billion at a $78 Billion Valuation",
      url: "https://www.axios.com/2026/12/04/cognition-ai-coding-valuation",
      summary: "Axios reports that Cognition raised more than $3 billion at a $78 billion post-money valuation, its third valuation increase of 2026. Cognition says its annualized revenue run rate is $1.4 billion, Devin now includes Devin Bots, and about 20% of Devin sessions involve security work; those revenue and usage figures are company claims, and the report is primarily a funding and business update rather than an independent product evaluation."
    }
  ];

  const existingItems = Array.isArray(window.newsFeed) ? window.newsFeed : [];
  const existingKeys = new Set(existingItems.map((item) => item && (item.url || item.title)).filter(Boolean));
  window.newsFeed = [...latestUpdates.filter((item) => !existingKeys.has(item.url || item.title)), ...existingItems];
})();
