(function () {
  const latestUpdates = [
    {
      source: "Axios",
      date: "2026-11-30",
      displayDate: "November 30, 2026",
      category: "mythos-news",
      companies: ["Anthropic"],
      title: "Axios: Anthropic Delays Frontier-Model Training and Proposes New AI Safeguards",
      url: "https://www.axios.com/2026/11/30/amodei-new-essay-pacing-ai-delay",
      summary: "Axios reports that Anthropic CEO Dario Amodei said the company proactively delayed pretraining its next frontier model by at least six weeks to strengthen model-weight security and alignment, not because of a known incident. He also proposed risk assessments, testing and auditing, embedded evaluators, and an experimental 14-day waiting period before a newly trained frontier-advancing model is used for research aimed at improving future models; these are Anthropic's stated practices and policy proposals, not an industry-wide standard."
    },
    {
      source: "AWS",
      date: "2026-11-30",
      displayDate: "November 30, 2026",
      category: "ai-general-news",
      companies: ["Amazon"],
      title: "AWS Quick Preview Hands Research Briefs to Kiro Without Losing Context",
      url: "https://aws.amazon.com/about-aws/whats-new/2026/11/aws-quick-kiro-integration-shared-license/",
      summary: "AWS announced a preview integration that lets someone research and plan in the Quick desktop app, turn that work into a task brief, and start or steer parallel Kiro coding sessions without re-explaining the context. Kiro still asks for approval before actions outside its permission settings. The preview is limited to US East (N. Virginia) and Europe (Frankfurt); the shared-license offer applies to eligible new Quick customers using IAM Identity Center and existing Kiro credit-pooling customers, with each $20 monthly Kiro seat adding 500 credits to the AWS account-and-Region pool."
    }
  ];

  const existingItems = Array.isArray(window.newsFeed) ? window.newsFeed : [];
  const existingKeys = new Set(existingItems.map((item) => item && (item.url || item.title)).filter(Boolean));
  window.newsFeed = [...latestUpdates.filter((item) => !existingKeys.has(item.url || item.title)), ...existingItems];
})();
