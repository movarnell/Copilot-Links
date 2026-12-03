(function () {
  const latestUpdates = [
    {
      source: "Associated Press",
      date: "2026-12-03",
      displayDate: "December 3, 2026",
      category: "mythos-news",
      companies: ["OpenAI", "Anthropic", "Google", "Amazon", "Microsoft"],
      title: "Tech Companies Back Faster Move to Post-Quantum Encryption",
      url: "https://apnews.com/article/ai-artificial-intelligence-encryption-security-a3b2a091e71e6ab8c166fe07f1cbe0cf",
      summary: "The Associated Press reports that OpenAI, Anthropic, Google and other technology companies backed U.S. guidance urging organizations to move to post-quantum encryption after AI labs disclosed cryptographic research to the government. U.S. and British officials said recent AI advances do not pose an immediate, widespread break of current encryption; the warning is about accelerating long-term migration, especially for high-value and critical systems."
    },
    {
      source: "TechCrunch",
      date: "2026-12-02",
      displayDate: "December 2, 2026",
      category: "mythos-news",
      companies: ["Perplexity", "Amazon", "AWS"],
      title: "Autonomous Attack Probed Perplexity for Cloud Model Credentials",
      url: "https://techcrunch.com/2026/12/02/perplexity-caught-an-autonomous-ai-hacker-trying-to-steal-tokens/",
      summary: "TechCrunch reports that an attacker used the open-source Cairn agent harness to probe Perplexity and at least two unnamed companies for credentials that could access frontier models through Amazon Bedrock. Perplexity said it contained the campaign and found an exposed command-and-control server; the report describes an unsuccessful credential-theft attempt, not a confirmed compromise of its Bedrock account."
    },
    {
      source: "TechCrunch",
      date: "2026-12-02",
      displayDate: "December 2, 2026",
      category: "ai-general-news",
      companies: ["OpenAI"],
      title: "OpenAI Expands Its Proactive Dots Agent to ChatGPT Plus",
      url: "https://techcrunch.com/2026/12/02/openai-rolls-out-dots-agent-to-chatgpt-plus/",
      summary: "OpenAI is rolling out Dots to adult ChatGPT Plus users in supported regions and extending access to eligible users in Europe, the U.K. and Switzerland. TechCrunch reports that the proactive assistant can work between conversations, use connected services and a cloud computer, and show ongoing work in an Activity view; password-manager sign-in and U.S. Wallet purchasing require user approval, and some announced capabilities are still forthcoming."
    }
  ];

  const existingItems = Array.isArray(window.newsFeed) ? window.newsFeed : [];
  const existingKeys = new Set(existingItems.map((item) => item && (item.url || item.title)).filter(Boolean));
  window.newsFeed = [...latestUpdates.filter((item) => !existingKeys.has(item.url || item.title)), ...existingItems];
})();
