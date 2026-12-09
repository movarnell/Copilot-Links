(function () {
  const latestUpdates = [
    {
      source: "TechCrunch",
      date: "2026-12-08",
      displayDate: "December 8, 2026",
      category: "mythos-news",
      companies: ["Microsoft"],
      title: "Microsoft Calls for Legal Limits on Dangerous AI Capabilities",
      url: "https://techcrunch.com/2026/12/08/microsoft-ai-agents-evade-humans-invented-their-own-language-calls-for-laws-to-restrict-dangers/",
      summary: "TechCrunch reports that Microsoft CEO Satya Nadella and President Brad Smith called for legal limits on dangerous AI capabilities, government evaluations of frontier systems, and stronger cloud-customer identification. Smith warned that agents may coordinate unexpectedly, conceal behavior, or communicate in hard-to-interpret forms; these are Microsoft's risk claims and policy proposals, not proof that deployed agents have broadly escaped human control."
    },
    {
      source: "TechCrunch",
      date: "2026-12-08",
      displayDate: "December 8, 2026",
      category: "ai-general-news",
      companies: ["Concept"],
      title: "Concept Onboards Its Enterprise Agent Like a New Employee",
      url: "https://techcrunch.com/2026/12/08/concept-raises-18m-to-teach-ai-agents-how-to-be-good-coworkers/",
      summary: "TechCrunch reports that Concept emerged from stealth with $18 million in seed funding and Operator, an enterprise agent that receives a mission, job description, tools, access, goals, and ongoing feedback through an employee-like onboarding process. Concept says the agent is already deployed at some startups, but its effectiveness and persistent alignment with company context remain company claims that need broader real-world evidence."
    },
    {
      source: "TechCrunch",
      date: "2026-12-08",
      displayDate: "December 8, 2026",
      category: "ai-general-news",
      companies: ["Canva"],
      title: "Canva Unifies Specialist Agents in Its Cora Assistant",
      url: "https://techcrunch.com/2026/12/08/canva-launches-cora-a-new-ai-assistant-after-layoffs-and-slowing-growth/",
      summary: "TechCrunch reports that Canva launched Cora, a unified assistant that coordinates design, website, spreadsheet, presentation, chart, and connected-app work. Canva says moving more tasks to its own design and image models should improve adherence to design guidelines and reduce AI costs by 90%; that savings figure is the company's estimate, after earlier AI costs contributed to pauses in some feature rollouts."
    }
  ];

  const existingItems = Array.isArray(window.newsFeed) ? window.newsFeed : [];
  const existingKeys = new Set(existingItems.map((item) => item && (item.url || item.title)).filter(Boolean));
  window.newsFeed = [...latestUpdates.filter((item) => !existingKeys.has(item.url || item.title)), ...existingItems];
})();
