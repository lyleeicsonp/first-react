import project1 from "@/assets/project1.png";
import project2 from "@/assets/project2.png";
import project3 from "@/assets/project3.png";

function Projects() {
  return (
    <section
  id="projects"
  className="max-w-5xl mx-auto px-10 py-20"
>
  <div className="mb-12">
    <h2 className="text-4xl font-bold text-gray-800">
      My Projects
    </h2>

    <p className="text-gray-500 mt-2">
      Some of the projects I have created while learning web development.
    </p>
  </div>

  <div className="space-y-8">

    {/* Project 1 */}
    <div className="flex items-center gap-6 p-5 border rounded-lg hover:bg-gray-50 transition">
      <img
        src={project1}
        alt="Project 1"
        className="w-44 h-28 object-cover rounded-md"
      />

      <div className="flex-1">
        <h3 className="text-xl font-semibold text-gray-800">
          Website
        </h3>

        <p className="text-gray-500 mt-2">
          A simple website created using Next.js and deployed online.
        </p>

        <a
          href="https://anvil.works/learn/examples/simple-website-guide"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 font-medium mt-3 inline-block"
        >
          Visit Project
        </a>
      </div>
    </div>

    {/* Project 2 */}
    <div className="flex items-center gap-6 p-5 border rounded-lg hover:bg-gray-50 transition">
      <img
        src={project2}
        alt="Project 2"
        className="w-44 h-28 object-cover rounded-md"
      />

      <div className="flex-1">
        <h3 className="text-xl font-semibold text-gray-800">
          Music Staff
        </h3>

        <p className="text-gray-500 mt-2">
          A modern church website with a clean and responsive design.
        </p>

        <a
          href="https://www.mymusicstaff.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 font-medium mt-3 inline-block"
        >
          Visit Project
        </a>
      </div>
    </div>

    {/* Project 3 */}
    <div className="flex items-center gap-6 p-5 border rounded-lg hover:bg-gray-50 transition">
      <img
        src={project3}
        alt="Project 3"
        className="w-44 h-28 object-cover rounded-md"
      />

      <div className="flex-1">
        <h3 className="text-xl font-semibold text-gray-800">
          UI Design
        </h3>

        <p className="text-gray-500 mt-2">
          Design concepts and interface ideas for future projects.
        </p>

        <a
          href="https://dribbble.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 font-medium mt-3 inline-block"
        >
          Visit Project
        </a>
      </div>
    </div>

  </div>
</section>
  );
}

export default Projects;