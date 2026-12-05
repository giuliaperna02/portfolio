import { RevealOnScroll } from "../RevealOnScroll";
import { CV_URL } from "../../constants";

export const Home = () => {
  return (
    // min-h-svh: the height of the screen with the phone browser's address bar
    // showing, so the content is centred in what is actually visible (min-h-screen
    // also counts the area under the bar and pushes it down). It does not change
    // while scrolling, so nothing jumps. pt-16 keeps clear of the fixed menu bar.
    <section
      id="home"
      className="min-h-svh pt-16 flex items-center justify-center relative"
    >
      <RevealOnScroll>
        <div className="text-center z-10 px-4 py-8">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-pink-400 leading-tight">
            Giulia Perna
          </h1>

          <p className="text-gray-100 text-base mb-8 max-w-xl mx-auto">
            I am a curator with a bilingual Master&apos;s degree in Arts, Museology and Curatorship from the University of Bologna. Art is what excites me most, and I love the challenge of turning artworks and stories into experiences that engage and inspire audiences.
            My goal is to join a team where I can grow, contribute and{" "}
            <span className="text-pink-400 font-semibold">turn this passion into my career</span>.{" "}
            Take a look around my portfolio to discover my journey and the stories behind my work.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#about"
              className="bg-pink-500 text-white py-3 px-6 rounded font-medium transition hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(236,72,153,0.4)]"
            >
              Discover my work
            </a>
            <a
              href={CV_URL}
              download
              className="border border-pink-500/60 text-pink-300 py-3 px-6 rounded font-medium transition hover:-translate-y-0.5 hover:bg-pink-500/10"
            >
              Download CV
            </a>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
