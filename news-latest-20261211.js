(function () {
  const latestUpdates = [
    {
      source: "TechCrunch",
      date: "2026-12-10",
      displayDate: "December 10, 2026",
      category: "mythos-news",
      companies: ["Google"],
      title: "Google Engineer Resigns Over the Pace and Direction of AI Development",
      url: "https://techcrunch.com/2026/12/10/google-engineer-resigns-over-reckless-pace-of-ai-development/",
      summary: "TechCrunch reports that 14-year Google engineer Jeff Klingner publicly resigned, citing Google's removal of its AI-weapons prohibition and his concerns about the pace of frontier and agentic AI development. Klingner said he was no longer working close to Google's AI research, and his account does not independently establish that current systems can recursively improve themselves or have escaped human control."
    },
    {
      source: "Axios",
      date: "2026-12-10",
      displayDate: "December 10, 2026",
      category: "ai-general-news",
      companies: ["NVIDIA"],
      title: "NVIDIA Proposes Tracking and Inspection Rules for Overseas AI Systems",
      url: "https://www.axios.com/2026/12/10/nvidia-jensen-huang-congress-chip-diversion",
      summary: "Axios reports that NVIDIA CEO Jensen Huang told a House Intelligence Committee briefing the company plans to retain ownership of complete AI systems supplied to regional cloud providers, require end-user disclosure and applicable U.S. licenses, use fleet monitoring, and conduct physical inspections. This is NVIDIA's proposed compliance model for those providers; its effectiveness against chip diversion has not yet been demonstrated."
    },
    {
      source: "TechCrunch",
      date: "2026-12-10",
      displayDate: "December 10, 2026",
      category: "ai-general-news",
      companies: ["Google"],
      title: "Gemini in Chrome Can Automatically Apply Saved Skills",
      url: "https://techcrunch.com/2026/12/10/gemini-in-chrome-can-now-automatically-apply-saved-ai-skills/",
      summary: "TechCrunch reports that Gemini in Chrome can now automatically apply relevant saved skills, create skills conversationally, and attach reference files for reusable context. Users can disable automatic use or invoke a skill manually; the update is rolling out on desktop in regions and languages where Gemini in Chrome is supported."
    },
    {
      source: "TechCrunch",
      date: "2026-12-10",
      displayDate: "December 10, 2026",
      category: "ai-general-news",
      companies: ["Meta"],
      title: "Meta Expands Muse Across Business Tools",
      url: "https://techcrunch.com/2026/12/10/muse-now-integrates-with-adobe-hubspot-and-more-business-platforms/",
      summary: "TechCrunch reports that Meta's Muse agent is adding Adobe, Airtable, Gusto, Hootsuite, HubSpot, Xero, and Zendesk integrations for multi-tool business workflows. Meta says nothing publishes, sends, or spends without user approval; higher limits, a dedicated workspace, and team access are only being tested in eligible Meta One professional plans."
    }
  ];

  const existingItems = Array.isArray(window.newsFeed) ? window.newsFeed : [];
  const existingKeys = new Set(existingItems.map((item) => item && (item.url || item.title)).filter(Boolean));
  window.newsFeed = [...latestUpdates.filter((item) => !existingKeys.has(item.url || item.title)), ...existingItems];
})();
