import project1 from "@/assets/project1.png";
import project2 from "@/assets/project2.png";
import project3 from "@/assets/project3.png";

const projects = [
    {
        image: project1,
        title: "Website",
        description:
            "A simple website created while learning modern web development.",
        link: "https://anvil.works/learn/examples/simple-website-guide",
    },
    {
        image: project2,
        title: "Music Staff",
        description:
            "A music-related website with a simple and clean interface.",
        link: "https://www.mymusicstaff.com/",
    },
    {
        image: project3,
        title: "UI Design",
        description:
            "Design ideas and interface concepts for future web projects.",
        link: "https://dribbble.com/",
    },
];

function Projects() {
    return (
        <section
            id="projects"
            className="max-w-6xl mx-auto px-6 md:px-10 py-20"
        >
            {/* Heading */}
            <div className="mb-12">
                <p className="text-sm font-semibold uppercase tracking-wider text-green-600">
                    My work
                </p>

                <h2 className="mt-2 text-4xl font-bold text-gray-800">
                    Projects
                </h2>

                <p className="mt-3 text-gray-500 max-w-xl">
                    Here are some of the projects I've worked on while
                    learning and improving my web development skills.
                </p>
            </div>

            {/* Project List */}
            <div className="space-y-6">
                {projects.map((project, index) => (
                    <article
                        key={project.title}
                        className="group flex flex-col sm:flex-row gap-6 p-5 border border-gray-200 rounded-xl hover:border-green-400 hover:shadow-md transition-all duration-300"
                    >
                        {/* Project Image */}
                        <img
                            src={project.image}
                            alt={project.title}
                            className="w-full sm:w-48 h-32 object-cover rounded-lg"
                        />

                        {/* Project Details */}
                        <div className="flex-1">
                            <div className="flex items-center gap-3">
                                <span className="text-sm font-mono text-green-600">
                                    0{index + 1}
                                </span>

                                <h3 className="text-xl font-semibold text-gray-800">
                                    {project.title}
                                </h3>
                            </div>

                            <p className="mt-2 text-gray-500 leading-relaxed">
                                {project.description}
                            </p>

                            <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block mt-4 text-sm font-semibold text-green-600 hover:text-green-700 hover:underline transition"
                            >
                                Visit Project →
                            </a>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default Projects;