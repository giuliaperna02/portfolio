import corliStaging from "../../assets/corli_staging.jpg";
import corliInauguration from "../../assets/corli_inauguration.jpg";
import saulLeiterSocial from "../../assets/saul_leiter_social.jpg";
import capolavoroGuidedTour from "../../assets/capolavoro_guided_tour.jpg";
import montelloInauguration from "../../assets/museum.jpg";
import montelloCurator from "../../assets/montello_inauguration.jpg";

import { RevealOnScroll } from "../RevealOnScroll";

export const Gallery = () => {
  // Six photos in pairs: Federico Corli exhibition, Palazzo Pallavicini (Vertigo Syndrome), Museo del Montello
  const items = [
    {
      img: corliStaging,
      position: "30% 50%",
      alt: "Giulia presenting artworks by Federico Corli on a gallery wall",
      caption: "🖼️ Staging of Federico Corli's artworks",
    },
    {
      img: corliInauguration,
      alt: "Inauguration of the Federico Corli exhibition, with sculptures on plinths",
      caption: "🥂 Inauguration of the Federico Corli exhibition",
    },
    {
      img: saulLeiterSocial,
      position: "50% 10%",
      alt: "Giulia in front of the Saul Leiter exhibition wall in Bologna",
      caption:
        "📱 Direct participation in the social media content of Vertigo Syndrome, the exhibition on Saul Leiter in Bologna",
    },
    {
      img: capolavoroGuidedTour,
      position: "50% 55%",
      alt: "Giulia leading a guided tour among 19th-century paintings",
      caption: (
        <>
          🗣️ Guided tour inside the show <em>Un Capolavoro di Giornata</em>
        </>
      ),
    },
    {
      img: montelloInauguration,
      alt: "Crowd gathered outside the Museo della Battaglia del Montello for its inauguration ceremony",
      caption: "🏛️ Museo della Battaglia del Montello – inauguration ceremony",
    },
    {
      img: montelloCurator,
      position: "50% 45%",
      alt: "Giulia pointing at her name as curator on the Museo della Battaglia del Montello wall panel",
      caption: "🏛️ Museo della Battaglia del Montello – curator at the museum",
    },
  ];

  return (
    <section id="gallery" className="py-20">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-12 text-center bg-gradient-to-r from-pink-500 to-purple-400 bg-clip-text text-transparent">
          Gallery
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
          {items.map(({ img, alt, caption, position = "50% 50%" }) => (
            <RevealOnScroll key={img}>
              <div className="flex flex-col items-center">
                <div className="w-full aspect-[4/3] overflow-hidden rounded-xl shadow-lg">
                  <img
                    src={img}
                    alt={alt}
                    loading="lazy"
                    style={{ objectPosition: position }}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <p className="mt-3 text-gray-400 text-sm">{caption}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};
