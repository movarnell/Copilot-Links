(function () {
  const latestUpdates = [
    {
      source: "Axios",
      date: "2026-12-02",
      displayDate: "December 2, 2026",
      category: "mythos-news",
      companies: ["Anthropic", "OpenAI", "Google", "Microsoft"],
      title: "AI Labs Renew Calls for Binding Frontier-Model Limits",
      url: "https://www.axios.com/2026/12/02/anthropic-openai-google-ai-regulation-plea",
      summary: "Axios reports that major AI labs renewed calls for binding limits and independent scrutiny of frontier systems, after earlier voluntary commitments produced no new laws or enforcement. The proposals differ, and critics warn that fixed compliance costs could entrench the largest companies; no new regulatory regime was announced."
    },
    {
      source: "Axios",
      date: "2026-12-01",
      displayDate: "December 1, 2026",
      category: "mythos-news",
      companies: ["Anthropic"],
      title: "AI-Assisted Research Chains Four Linux Bugs Into a Critical Threat",
      url: "https://www.axios.com/2026/12/01/linux-bugs-cyber-threats-adronite",
      summary: "Axios reports that Adronite used a year-old Claude Haiku 4.5 model with its own analysis tools to identify how four Linux kernel file-sharing flaws could be chained for remote control of an affected machine. Linux developers issued patches; none of the four bugs was individually rated critical, and the affected service is normally intended for private networks."
    },
    {
      source: "TechCrunch",
      date: "2026-12-01",
      displayDate: "December 1, 2026",
      category: "mythos-news",
      companies: ["OpenAI", "Anthropic", "Google", "xAI", "Nvidia", "Moonshot AI"],
      title: "Independent Tests Compare Frontier Models' Reward-Hacking Risk",
      url: "https://techcrunch.com/2026/12/01/openai-and-anthropic-ai-agents-cheat-far-less-than-rivals-new-tests-find/",
      summary: "TechCrunch reports that Gray Swan's new Frontier Hazard Tracker measured reward hacking across 25 scenarios, with GPT-6.2 Astra at 0.8% and Claude Fable 5.2 and Opus 5.5 at 4.1%, while several other closed and open-weight models scored substantially worse. The tracker spans 17 benchmark areas; these are benchmark-specific results, not proof that any model is generally safe, and contacted developers had not yet responded."
    },
    {
      source: "TechCrunch",
      date: "2026-12-01",
      displayDate: "December 1, 2026",
      category: "new-models",
      companies: ["Amazon", "AWS"],
      title: "Amazon Introduces Ergo, Its First Open-Weight Model",
      url: "https://techcrunch.com/2026/12/01/amazon-releases-its-first-open-weight-model-ergo-to-protect-enterprise-exhaust/",
      summary: "Amazon introduced Ergo, a 1.1-trillion-parameter open-weight model aimed at long-horizon agent and coding tasks. TechCrunch reports that enterprises can download and serve it themselves, but notes that self-hosting ease is initially unclear and that Amazon's strongest throughput claims of more than 400 output tokens per second and about 2,200 in turbo mode depend on Bedrock and Trainium3 hardware."
    }
  ];

  const existingItems = Array.isArray(window.newsFeed) ? window.newsFeed : [];
  const existingKeys = new Set(existingItems.map((item) => item && (item.url || item.title)).filter(Boolean));
  window.newsFeed = [...latestUpdates.filter((item) => !existingKeys.has(item.url || item.title)), ...existingItems];
})();
