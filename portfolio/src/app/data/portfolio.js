// All the text on the site lives here. Edit this file to update the portfolio.
export const GITHUB_URL = "https://github.com/DhruvaMakwana24";

export const sections = {
  "about.js": {
    title: "Dhruva Makwana",
    intro: "M.Sc. student in SAP Engineering & Analytics, working towards a career as a technical SAP consultant who codes.",
    items: [
      { name: "M.Sc. SAP Engineering & Analytics", meta: "Hochschule Fresenius, Heidelberg, 2026–2028" },
      { name: "B.E./B.Tech. Computer Science", meta: "KIT College of Engineering, Kolhapur, 2025" },
      { name: "Web Development Intern", meta: "SFS India Pvt Ltd, Jan–Apr 2025" },
    ],
  },
  "projects.js": {
    title: "Projects",
    items: [
      { name: "Used-car price prediction", meta: "Python, Pandas, scikit-learn", text: "Predicts resale prices from UK market data using linear regression and random forest.", certificate: "/certificates/certificate.pdf" },
    ],
  },
  "skills.js": {
    title: "Skills",
    items: [
      { name: "Programming", meta: "Python, SQL, JavaScript" },
      { name: "Web and tools", meta: "Next.js, React, Docker, Git" },
      { name: "Data and AI", meta: "Pandas, scikit-learn, RAG, Ollama" },
      { name: "Languages", meta: "English (C2), German (learning, A1–A2)" },
    ],
  },
  "contact.js": {
    title: "Contact",
    items: [
      { name: "Email", meta: "makwanadhruva712@gmail.com", href: "mailto:makwanadhruva712@gmail.com" },
      { name: "LinkedIn", meta: "Dhruva Makwana", href: "https://www.linkedin.com/in/dhruva-makwana-99731525b" },
      { name: "GitHub", meta: "DhruvaMakwana24", href: GITHUB_URL },
    ],
  },
};

export const files = Object.keys(sections);

// Public GitHub repositories
const repo = (name, title, meta, text) => ({ name: title, meta: `${meta} (view on GitHub)`, href: `${GITHUB_URL}/${name}`, text });

sections["projects.js"].items.push(
  repo("Payflow-Ai-", "Payflow AI (in progress)", "Python, MySQL", "Designing a platform for resolving invoice exceptions. The database models and design documents are in the repo."),
  repo("CrisisSentinel", "CrisisSentinel", "Team of three, Nebius x NVIDIA hackathon, Python, Nebius", "Shows how a real-world supply disruption could affect a fictional carmaker’s orders and money, then suggests a response. I built the procurement data layer and the tests."),
  repo("SAP Procurement-Copilot", "Procurement Copilot", "Python, PostgreSQL, pgvector, Ollama, Docker", "A multi-agent assistant for purchasing questions, with human approval, retries and fallbacks. Uses fictional company data."),
  repo("Team-Maverickes-Website", "Team Mavericks website", "PHP", "A team website with event registration, meeting scheduling and task management."),
  repo("Arcane", "Arcane", "PHP, CSS", "An online treasure hunt where players solve puzzles to reach the next round."),
  repo("Interview-website", "Interview website", "PHP, CSS", "A web project with an admin panel."),
);

sections["certificates.js"] = { title: "Certificates", items: [] };
files.splice(files.indexOf("contact.js"), 0, "certificates.js");
