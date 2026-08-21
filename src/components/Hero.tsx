import heroImg from "@/assets/hero-img.png";

function Hero() {
  return (
    <section id="home" className="max-w-7xl mx-auto px-6 md:px-12 py-10">
      <div className="min-h-[75vh] grid md:grid-cols-2 items-center gap-10">

        {/* Text */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-500">
            Front-End Developer
          </p>

          <h1 className="mt-5 text-5xl md:text-7xl font-bold tracking-tight text-gray-900">
            Hey, I'm
            <span className="block text-green-500">
              Ericson.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-base md:text-lg leading-relaxed text-gray-500">
            I build simple and responsive websites while learning,
            experimenting, and turning ideas into something real.
          </p>

          <div className="mt-8 flex items-center gap-5">
            <a
              href="#projects"
              className="rounded-full bg-gray-900 px-7 py-3.5 text-sm font-medium text-white
              transition-all duration-300 hover:bg-green-500 hover:-translate-y-1"
            >
              Explore my work
            </a>

          </div>
        </div>

        {/* Image */}
        <div className="relative flex justify-center md:justify-end">
          {/* Background shape */}
          <div className="absolute right-5 md:right-10 w-72 h-72 md:w-[420px] md:h-[420px]
            rounded-full bg-green-100 -z-10" />

          <img
            src={heroImg}
            alt="Ericson"
            className="w-[300px] md:w-[430px] lg:w-[500px]
            object-contain transition-transform duration-500 hover:scale-105"
          />

          {/* Small floating label */}
          <div className="absolute bottom-5 left-5 md:left-10
            rounded-2xl bg-white/90 backdrop-blur-sm px-5 py-3
            shadow-lg"
          >
            <p className="text-xs text-gray-400">Currently</p>
            <p className="text-sm font-semibold text-gray-800">
              Learning React ⚡
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;