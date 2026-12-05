import { RevealOnScroll } from "../RevealOnScroll";

// Four groups with four skills each, so the 2×2 grid stays symmetric.
// A skill can have a `level` (shown under its name), as the languages do.
const groups = [
  {
    icon: "🏛️",
    title: "Curatorial & Museum",
    skills: [
      { name: "Exhibition Design" },
      { name: "Collections Management" },
      { name: "Inventory & Cataloguing" },
      { name: "Art Curation" },
    ],
  },
  {
    icon: "🗣️",
    title: "Communication & Public Engagement",
    skills: [
      { name: "Public Speaking" },
      { name: "Language Mediation" },
      { name: "Museum Proposal Writing" },
      { name: "Team Collaboration" },
    ],
  },
  {
    icon: "🌍",
    title: "Languages",
    skills: [
      { name: "Italian", level: "Native" },
      { name: "French", level: "Advanced" },
      { name: "English", level: "Advanced" },
      { name: "Spanish", level: "Intermediate" },
    ],
  },
  {
    icon: "📊",
    title: "Economic & Management",
    skills: [
      { name: "Basic Accounting & Financial Statements" },
      { name: "Cost Analysis & Budget Awareness" },
      { name: "SWOT Analysis" },
      { name: "Cultural Project Evaluation" },
    ],
  },
];

export const Skills = () => {
  return (
    <section id="skills" className="py-20">
      <RevealOnScroll>
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center bg-gradient-to-r from-pink-500 to-purple-400 bg-clip-text text-transparent">
            Skills
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {groups.map(({ icon, title, skills }) => (
              <div
                key={title}
                className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-pink-500/30 transition"
              >
                <h3 className="text-lg font-bold mb-5 text-center">
                  <span className="mr-2">{icon}</span>
                  {title}
                </h3>
                {/* 2×2 grid of equal-size tiles */}
                <div className="grid grid-cols-2 gap-3">
                  {skills.map(({ name, level }) => (
                    <div
                      key={name}
                      className="flex flex-col items-center justify-center text-center min-h-[3.5rem] py-2 px-3 rounded-lg bg-white/5 border border-white/10 text-gray-100 text-sm hover:border-pink-500/40 hover:text-pink-300 transition"
                    >
                      <span>{name}</span>
                      {level && (
                        <span className="text-xs text-gray-400 mt-0.5">
                          {level}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
