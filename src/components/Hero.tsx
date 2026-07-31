import heroImg from "@/assets/hero-img.png";

function Hero() {
  return (
    <section
      id="home"
      className="max-w-7xl mx-auto px-12 py-5"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-20">

        {/* Left Side */}
        <div>
          <p className="text-green-500 font-semibold uppercase tracking-widest">
            Welcome to My Portfolio
          </p>

          <h1 className="mt-4 text-6xl font-extrabold text-gray-900 leading-tight">
            Hello, I'm <br />
            Ericson
          </h1>

          <p className="mt-6 text-lg text-gray-600 max-w-md">
            I'm currently learning React and creating clean,
            responsive websites while improving my front-end
            development skills.
          </p>

          <a
            href="#projects"
            className="inline-block mt-8 bg-gray-900 text-white px-8 py-3 rounded-full hover:bg-green-500 transition"
          >
            View My Work
          </a>
        </div>

        {/* Right Side */}
        <div className="flex justify-center">
          <img
            src={heroImg}
            alt="Hero"
            className="w-[500px] h-120 drop-shadow-2xl"
          />
        </div>

      </div>
    </section>
  );
}

export default Hero;