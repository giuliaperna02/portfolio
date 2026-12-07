import { RevealOnScroll } from "../RevealOnScroll";
import { THESIS_URL } from "../../constants";

const linkClass = "text-pink-400 hover:text-pink-300 underline underline-offset-4";

const education = [
  {
    degree: "Master's Degree",
    field: "Arts, Museology & Curatorship",
    school: "University of Bologna, Italy",
    date: "2024 – 2026",
    note: "Final grade: 110/110 cum laude",
  },
  {
    degree: "Bachelor's Degree",
    field: "Cultural Heritage",
    school: "University of Bologna – Ravenna",
    date: "2021 – 2024",
    note: "Final grade: 106/110",
  },
  {
    degree: "Technical High School Diploma",
    field: "Tourism",
    school: "ITC Manfredi-Tanari, Bologna",
    date: "2016 – 2021",
    note: "Final grade: 100/100",
  },
];

const experiences = [
  {
    title: (
      <>
        <em>Un Capolavoro di Giornata. Dall&apos;alba al tramonto nell&apos;Ottocento</em> by Vertigo Syndrome S.r.l.
      </>
    ),
    place: "Palazzo Pallavicini, Bologna, Via San Felice",
    date: "Oct 2026 – Jan 2027",
    details: (
      <p>
        Exhibition produced by Vertigo Syndrome and curated by Francesca Senigaglia. Production assistant, work in ticket office and bookshop, guard room and group leader within the exhibition route, translator of multimedia content, social media communication and collaboration with other Vertigo Syndrome exhibitions.
      </p>
    ),
  },
  {
    title: "Curator of Federico Corli's solo exhibition",
    place: "Ferrara, via Bersaglieri del Po, 25",
    date: "Sep 2026",
    details: (
      <p>
        Installation, management of contacts with the area and exhibition of the works of the Ferrarese artist Federico Corli. Exhibition with the patronage of the municipality of the city of Ferrara.{" "}
        <a
          href="https://www.estense.com/2026/1206244/federico-corli-torna-al-dosso-dossi-con-imago-la-sua-prima-personale/"
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          Read the article on Estense.com
        </a>
      </p>
    ),
  },
  {
    title: "Curricular Internship with Final Thesis at Vertigo Srl",
    place: "Palazzo Pallavicini, Bologna, Via San Felice",
    date: "Jan – Jul 2026",
    details: (
      <p>
        Exhibition <em>Saul Leiter. Una finestra punteggiata di gocce di pioggia</em>. Production assistant, ticketing, group leader within the exhibition route, translator of multimedia content and social media communication.{" "}
        <a href={THESIS_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
          Read the thesis (PDF)
        </a>
      </p>
    ),
  },
  {
    title: "Curator at the Museo Battaglia del Montello",
    place: "Museo della Battaglia del Montello, Nervesa della Battaglia (TV)",
    date: "Oct 2024 – Sep 2026",
    details: (
      <p>
        Cataloguing and inventorying artifacts from the Battle of Montello. Setting up of the museum&apos;s permanent collection and communication with regional authorities.{" "}
        <a
          href="https://www.battagliadelsolstizio.it/museo-battaglia-del-montello/"
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          Visit the museum&apos;s page
        </a>
      </p>
    ),
  },
  {
    title: "Participated in Mark Lewis's new art video performance",
    place: "Bologna",
    date: "Sep 2026",
    details: (
      <p>
        Took part in a new video work by the artist Mark Lewis (26 September 2026), presented as part of Art City Bologna 2027.
      </p>
    ),
  },
  {
    title: "Food & Beverage Attendant at Music Events",
    place: "Unipol Arena, Casalecchio di Reno (BO)",
    date: "2022 – 2026",
    details: (
      <p>Provided food and beverage service during large-scale music events.</p>
    ),
  },
  {
    title: "Internship – Museo degli Alpini",
    place: "Conegliano (TV)",
    date: "Feb – Mar 2024",
    details: (
      <p>
        Catalogued WWI and WWII historical artifacts, drafted curatorial notes and designed exhibition concepts.{" "}
        <a
          href="https://www.qdpnews.it/comuni/conegliano/da-bologna-alla-marca-per-il-tirocinio-universitario-giulia-racconta-la-sua-avventura-al-museo-degli-alpini/"
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          Read the interview on Qdp News
        </a>
      </p>
    ),
  },
  {
    title: "Language Internship – Babel Language Projects",
    place: "Bournemouth, UK",
    date: "Nov 2019",
    details: (
      <p>Strengthened English communication through immersive language labs.</p>
    ),
  },
  {
    title: "Office Internship – UniSalute",
    place: "Bologna",
    date: "Jul 2019",
    details: (
      <p>Supported customer service and document archiving during a school work-experience programme.</p>
    ),
  },
];

const languages = [
  { name: "Italian", level: "Native" },
  { name: "French", level: "Advanced" },
  { name: "English", level: "Advanced" },
  { name: "Spanish", level: "Intermediate" },
];

export const About = () => {
  return (
    <section id="about" className="py-20">
      <div className="max-w-5xl mx-auto px-4">
        <RevealOnScroll>
          <h2 className="text-3xl font-bold mb-12 text-center text-pink-400">
            About Me
          </h2>

          {/* Education: short entries, laid out side by side */}
          <h3 className="text-xl font-bold mb-6">🎓 Education</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {education.map(({ degree, field, school, date, note }) => (
              <div
                key={degree}
                className="h-full flex flex-col p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-pink-500/30 transition"
              >
                <span className="self-start mb-3 text-xs font-mono font-semibold text-pink-400 bg-pink-500/10 py-1 px-3 rounded-full">
                  {date}
                </span>
                {/* Line 1: the qualification, line 2: the subject */}
                <h4 className="font-bold text-gray-100">{degree}</h4>
                <p className="text-gray-200">{field}</p>
                {/* School and grade sit at the bottom so they line up across cards */}
                <div className="mt-auto pt-4">
                  <p className="text-sm text-gray-400">{school}</p>
                  {note && <p className="text-sm text-pink-300 mt-1">{note}</p>}
                </div>
              </div>
            ))}
          </div>
        </RevealOnScroll>

        {/* Languages: four short cards, same style as Education */}
        <RevealOnScroll>
          <h3 className="text-xl font-bold mt-16 mb-6">🌍 Languages</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {languages.map(({ name, level }) => (
              <div
                key={name}
                className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-pink-500/30 transition"
              >
                <h4 className="font-bold text-gray-100">{name}</h4>
                <p className="text-sm text-pink-300 mt-1">{level}</p>
              </div>
            ))}
          </div>
        </RevealOnScroll>

        {/* Experiences: a vertical timeline, dates in their own column on wide screens */}
        <h3 className="text-xl font-bold mt-16 mb-8">🧾 Experiences</h3>
        <ol>
          {experiences.map(({ title, place, date, details }, index) => {
            const isLast = index === experiences.length - 1;
            return (
              <li key={index}>
                <RevealOnScroll>
                  <div className="md:grid md:grid-cols-[10.5rem_1fr] md:gap-8">
                    <div className="hidden md:block text-right whitespace-nowrap pt-0.5 text-sm font-mono font-semibold text-pink-400">
                      {date}
                    </div>
                    <div
                      className={`relative pl-8 border-l border-white/15 ${
                        isLast ? "pb-2" : "pb-10"
                      }`}
                    >
                      <span className="absolute -left-[6px] top-1.5 w-[11px] h-[11px] rounded-full bg-pink-500 shadow-[0_0_10px_rgba(236,72,153,0.6)]" />
                      {date && (
                        <span className="md:hidden inline-block mb-2 text-xs font-mono font-semibold text-pink-400 bg-pink-500/10 py-1 px-3 rounded-full">
                          {date}
                        </span>
                      )}
                      <h4 className="font-bold text-gray-100">{title}</h4>
                      <p className="text-sm text-gray-500 mb-2">{place}</p>
                      <div className="text-sm text-gray-400 leading-relaxed md:text-justify">
                        {details}
                      </div>
                    </div>
                  </div>
                </RevealOnScroll>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};
