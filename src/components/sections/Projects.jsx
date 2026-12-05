import { RevealOnScroll } from "../RevealOnScroll";

export const Projects = () => {
  const projects = [
    {
      title: "Curator of Federico Corli's solo exhibition",
      description:
        "Curated and installed a solo exhibition of works by the Ferrara-born artist Federico Corli. My role included overseeing the installation, coordinating the display of the works and maintaining relations with local stakeholders and institutions. The exhibition was held under the patronage of the Municipality of Ferrara.",
      keywords: [
        "Solo Exhibition",
        "Installation",
        "Stakeholder Relations",
        "Institutional Patronage",
      ],
    },
    {
      title: "Master's Thesis: Constructing the Exhibition Experience",
      description:
        "Final dissertation on Vertigo Syndrome's retrospective Saul Leiter. A Window Covered with Raindrops at Palazzo Pallavicini. Based on my internship, direct observation and interviews with curator Anne Morin and the production team, it explores how cultural mediation shapes the visitor's experience.",
      keywords: [
        "Cultural Mediation",
        "Exhibition Production",
        "Visitor Experience",
        "Curatorial Research",
      ],
    },
    {
      title: "Museo della Battaglia del Montello",
      description:
        "Curatorial and exhibition project for the museum in Nervesa della Battaglia (TV), founded by the Battaglia del Solstizio Historical and Cultural Association. Responsible for museum templates, technical wall texts, exhibition layout and collection inventory. The museum was inaugurated in September 2025.",
      keywords: [
        "Museum Design",
        "Exhibition Setup",
        "Technical Wall Texts",
        "Inventory & Cataloguing",
      ],
    },
    {
      title: "Metamorphosis",
      description:
        "Conceptual curatorial project exploring transformation as a cultural and biological process. Designed as a fictional exhibition intertwining science, art, and technology to investigate identity, the body, and societal change through interdisciplinary narratives.",
      keywords: [
        "Conceptual Curation",
        "Exhibition Narrative",
        "Science & Art Dialogue",
        "Thematic Research",
      ],
    },
    {
      title: "La Ville",
      description:
        "Group curatorial project conceived for a physical exhibition at the Supino Library (University of Bologna). The project compares Superstudio’s Ideal Cities with Italo Calvino’s Invisible Cities, reflecting on dwelling, urban imagination, and the perception of space.",
      keywords: [
        "Urban Studies",
        "Exhibition Theory",
        "Collective Curation",
        "Spatial Interpretation",
      ],
    },
    {
      title: "Between Hell and Paradise: The Historic Condemnation of Women",
      description:
        "Curatorial project developed as a visual sequence of images exploring the historical representation of women in art. The exhibition examines the dichotomy between sanctification and demonisation through painting and iconographic analysis.",
      keywords: [
        "Iconographic Analysis",
        "Visual Curation",
        "Gender Studies",
        "Art History",
      ],
    },
    {
      title: "Ninety Degrees",
      description:
        "Exhibition project investigating the relationship between humans and nature through the symbolic use of the right angle. Organised into three rooms and designed for a bidirectional experience, guiding visitors from natural micro-details to large-scale urban interventions.",
      keywords: [
        "Exhibition Design",
        "Spatial Narrative",
        "Environmental Humanities",
        "Visitor Experience",
      ],
    },
    {
      title: "Translation and Cultural Adaptation of Scientific Content",
      description:
        "Translated scientific and educational material between Italian and French for use in museum exhibits and guided tours. Ensured linguistic fidelity and cultural sensitivity when conveying complex topics to public audiences.",
      keywords: [
        "French Translation",
        "Educational Content",
        "Intercultural Communication",
        "Guided Tours",
      ],
    },
  ];

  return (
    <section id="projects" className="py-20">
      <div className="max-w-5xl mx-auto px-4 break-words">
        <h2 className="text-3xl font-bold mb-12 text-center bg-gradient-to-r from-pink-500 to-purple-400 bg-clip-text text-transparent">
          Curatorial Projects
        </h2>

        {/* The two cards in a row share its height; each row fits its own text */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => {
            return (
              <RevealOnScroll key={project.title}>
                <div className="h-full flex flex-col p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-pink-500/30 hover:shadow-[0_2px_8px_rgba(236,72,153,0.2)] transition">
                  <h3 className="text-xl font-bold mb-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 mb-6">
                    {project.description}
                  </p>
                  {/* Keywords: one line under a divider, at the bottom so they line up across a row */}
                  <ul className="mt-auto pt-4 border-t border-white/10 flex flex-wrap gap-x-4 gap-y-1 text-xs font-mono uppercase tracking-wider text-gray-500">
                    {project.keywords.map((keyword) => (
                      <li key={keyword} className="flex items-center gap-2 whitespace-nowrap">
                        <span className="w-1 h-1 rounded-full bg-pink-500/70" />
                        {keyword}
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
};
