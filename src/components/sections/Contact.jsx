import { RevealOnScroll } from "../RevealOnScroll";

const contacts = [
  {
    label: "Email",
    value: "pernagiulia02@gmail.com",
    href: "mailto:pernagiulia02@gmail.com",
  },
  {
    label: "Phone",
    value: "+39 3775350315",
    href: "tel:+393775350315",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/giulia-perna",
    href: "https://www.linkedin.com/in/giulia-perna-578a25335",
    external: true,
  },
  {
    label: "Instagram",
    value: "@giulia.perna",
    href: "https://www.instagram.com/jennyof.oldstone/",
    external: true,
  },
];

export const Contact = () => {
  return (
    <section id="contact" className="py-20">
      <RevealOnScroll>
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-12 text-center bg-gradient-to-r from-pink-500 to-purple-400 bg-clip-text text-transparent">
            Contact
          </h2>

          {/* Each contact is a card; the whole card is clickable */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {contacts.map(({ label, value, href, external }) => (
              <a
                key={label}
                href={href}
                {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                className="block p-5 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-pink-500/30 transition"
              >
                <span className="block text-xs font-mono uppercase tracking-widest text-gray-500 mb-1">
                  {label}
                </span>
                <span className="text-pink-400 break-all">{value}</span>
              </a>
            ))}
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
