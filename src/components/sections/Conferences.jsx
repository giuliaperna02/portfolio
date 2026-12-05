import { RevealOnScroll } from "../RevealOnScroll";

export const Conferences = () => {
  const conferences = [
    {
      title: "Comunicare il museo oggi: patrimonio, pubblici ed eventi",
      venue: "Memoriale Veneto della Grande Guerra, Montebelluna (TV)",
      curator: "Maria Elena Colombo",
    },
    {
      title: "Gestione e manutenzione ordinaria dei documenti cartacei nei Musei",
      venue: "Memoriale Veneto della Grande Guerra, Montebelluna (TV)",
      curator: "Nadia Piazza",
    },
  ];

  return (
    <section id="conferences" className="py-20">
      <RevealOnScroll>
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center bg-gradient-to-r from-pink-500 to-purple-400 bg-clip-text text-transparent">
            Conferences &amp; Seminars
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {conferences.map(({ title, venue, curator }) => (
              <div
                key={title}
                className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-pink-500/30 transition"
              >
                <h3 className="text-lg font-bold mb-3">{title}</h3>
                <div className="pl-4 border-l-2 border-pink-500 space-y-1">
                  <p className="text-sm text-gray-400">{venue}</p>
                  <p className="text-sm text-gray-400">
                    Curatorship: <span className="text-gray-300">{curator}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
