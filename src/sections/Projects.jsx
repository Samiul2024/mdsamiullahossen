
import { projects } from "../data/projectsData";
import { Link } from "react-router-dom";
import FeaturedProjectCard from "../components/FeaturedProjectCard";

export default function Projects() {
  // Featured projects in the desired order
  const featuredIds = [1, 2, 3];

  const featuredProjects = featuredIds
    .map((id) => projects.find((proj) => proj.id === id))
    .filter(Boolean);

  return (
    <section className="p-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">

        {/* SECTION TITLE */}
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
          🚀 Featured Projects
        </h2>

        {/* PROJECT CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((proj) => (
            <FeaturedProjectCard
              key={proj.id}
              proj={proj}
            />
          ))}
        </div>

        {/* VIEW ALL PROJECTS */}
        <div className="text-center mt-10">
          <Link
            to="/projects"
            className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300 shadow-md"
          >
            View All Projects →
          </Link>
        </div>

      </div>
    </section>
  );
}
