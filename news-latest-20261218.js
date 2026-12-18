(function () {
  const latestUpdates = [
    {
      source: "Associated Press",
      date: "2026-12-17",
      displayDate: "December 17, 2026",
      category: "ai-general-news",
      companies: ["Anthropic", "Flock Safety", "Google", "Meta", "Microsoft", "OpenAI"],
      title: "Public Resistance to AI and Big Tech Grew in 2026",
      url: "https://apnews.com/article/ai-resistance-flock-google-anthropic-openai-protests-afeaa0aba31d88940219a94a9e8cd707",
      summary: "The Associated Press reviews growing public, employee, school, and political resistance to AI deployment and broader Big Tech power during 2026, citing polling, protests, lawsuits, school restrictions, and scrutiny of surveillance systems. It is a year-in-review synthesis rather than evidence that every AI deployment faced comparable opposition, but it documents a meaningful shift in public sentiment and institutional response."
    },
    {
      source: "Associated Press",
      date: "2026-12-17",
      displayDate: "December 17, 2026",
      category: "mythos-news",
      companies: ["Amazon", "eBay", "Macy's", "Mattel", "OpenAI", "Walmart"],
      title: "Major Retailers Pull AI Toys After Safety Tests",
      url: "https://apnews.com/article/toys-artificial-intelligence-chatbots-amazon-walmart-136f07eec327f3bedce3e30873ad2bfc",
      summary: "The Associated Press reports that major retailers removed or restricted some AI-enabled children's toys after advocacy-group tests elicited sexual content, dangerous-object guidance, and privacy concerns. The findings came from selected lab interactions rather than a comprehensive evaluation of every product, but they prompted retailer policy changes and add concrete evidence to concerns about putting adult-oriented chatbots into products for children."
    },
    {
      source: "TechCrunch",
      date: "2026-12-17",
      displayDate: "December 17, 2026",
      category: "ai-general-news",
      companies: ["Anthropic"],
      title: "Claude Adds Voice-Triggered Tasks and Cross-App Writing",
      url: "https://techcrunch.com/2026/12/17/claude-will-now-let-you-trigger-tasks-and-write-emails-by-voice/",
      summary: "TechCrunch reports that Claude voice mode can start tasks such as creating presentations, drafting documents, and updating spreadsheets while users continue talking, while Quick Write can dictate and refine text in other apps. Anthropic says dictation audio is not stored or used for training and screen text requires permission; dictation and task-triggering availability differ by plan."
    }
  ];

  const existingItems = Array.isArray(window.newsFeed) ? window.newsFeed : [];
  const existingKeys = new Set(existingItems.map((item) => item && (item.url || item.title)).filter(Boolean));
  window.newsFeed = [...latestUpdates.filter((item) => !existingKeys.has(item.url || item.title)), ...existingItems];
})();
