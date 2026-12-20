(function () {
  const latestUpdates = [
    {
      source: "Axios",
      date: "2026-12-19",
      displayDate: "December 19, 2026",
      category: "mythos-news",
      companies: ["OpenAI"],
      title: "Skydive Tests Expose Cross-App Agent Security Gaps",
      url: "https://www.axios.com/2026/12/19/openai-skydive-security-nightmare",
      summary: "Axios reports that OpenAI's Skydive computer-control agent can blur personal and work data boundaries while complicating agent identity, authorization, auditing, and prompt-injection defenses. In a limited set of hands-on tests, safeguards required manual login or confirmation for some sensitive actions, but the article is not a systematic security evaluation and does not establish how every site or workflow behaves."
    },
    {
      source: "GitHub",
      date: "2026-12-18",
      displayDate: "December 18, 2026",
      category: "new-models",
      companies: ["GitHub", "Google"],
      title: "Gemini Helium Is Generally Available in GitHub Copilot",
      url: "https://github.blog/changelog/2026-12-18-gemini-helium-in-github-copilot/",
      summary: "GitHub says Gemini Helium is generally available for tool-assisted, multistep agentic coding across Copilot clients, with gradual rollout and provider-list-price usage billing. It is offered on Pro, Pro+, Max, Business, and Enterprise usage-based plans; legacy annual subscriptions still using premium requests are excluded, and organization policy can restrict access."
    },
    {
      source: "OpenAI",
      date: "2026-12-18",
      displayDate: "December 18, 2026",
      category: "ai-general-news",
      companies: ["OpenAI"],
      title: "OpenAI Measures Gaps in Human Oversight of Research Agents",
      url: "https://openai.com/index/human-oversight-of-ai-research/",
      summary: "OpenAI reports that Codex made 16 times more research-design decisions in November than in April, and surveyed researchers said they were unsure what their agent had done 43% of the time. Among questions they attempted, researchers answered 45% correctly; this is an internal study of one slice of research work, not independent validation, and consequential decisions can receive additional review."
    },
    {
      source: "OpenAI",
      date: "2026-12-18",
      displayDate: "December 18, 2026",
      category: "new-models",
      companies: ["OpenAI"],
      title: "GPT-Live-1.2 Adds Full-Duplex Video to Voice",
      url: "https://openai.com/index/introducing-gpt-live-1-2/",
      summary: "OpenAI released GPT-Live-1.2 with continuous listening, speaking, and camera or shared-screen video processing, and made it available through the API and as the default voice model for eligible paid ChatGPT tiers. Camera and screen sharing depend on plan and mobile-app eligibility, and OpenAI warns the model can miss fast actions, misread small text, or infer that a step was completed when it was not."
    }
  ];

  const existingItems = Array.isArray(window.newsFeed) ? window.newsFeed : [];
  const existingKeys = new Set(existingItems.map((item) => item && (item.url || item.title)).filter(Boolean));
  window.newsFeed = [...latestUpdates.filter((item) => !existingKeys.has(item.url || item.title)), ...existingItems];
})();
