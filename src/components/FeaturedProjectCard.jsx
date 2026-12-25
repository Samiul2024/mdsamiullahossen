
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function FeaturedProjectCard({ proj }) {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className="relative flex flex-col h-full p-5 rounded-2xl bg-gradient-to-br from-white to-gray-100 shadow-md hover:shadow-2xl border border-gray-200 overflow-hidden"
    >
      {/* GLOW EFFECT */}
      <div className="absolute inset-0 opacity-0 hover:opacity-100 transition duration-300 bg-gradient-to-r from-blue-500/10 to-purple-500/10 blur-xl pointer-events-none"></div>

      <div className="relative z-10 flex flex-col flex-1">

        {/* CATEGORY */}
        <span className="text-xs font-semibold text-blue-600 mb-2">
          {proj.category}
        </span>

        {/* PROJECT NAME */}
        <h3 className="text-xl font-bold mb-3 text-gray-900">
          {proj.name}
        </h3>

        {/* DESCRIPTION */}
        <p className="text-sm text-gray-600 mb-4 leading-relaxed line-clamp-4">
          {proj.description}
        </p>

        {/* TECH STACK */}
        <div className="flex flex-wrap gap-2 mb-5">
          {proj.techStack?.slice(0, 5).map((tech, index) => (
            <span
              key={index}
              className="text-xs px-2.5 py-1 bg-blue-100 text-blue-700 rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* FEATURES */}
        <ul className="text-sm text-gray-600 mb-5 space-y-1">
          {proj.features?.slice(0, 3).map((feature, index) => (
            <li key={index} className="flex gap-2">
              <span className="text-green-600">✓</span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {/* BUTTONS */}
        <div className="flex justify-between items-center gap-3 mt-auto pt-3">

          {/* LIVE SITE */}
          <a
            href={proj.liveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-center px-4 py-2.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300"
          >
            Live Site ↗
          </a>

          {/* DETAILS */}
          <Link
            to={`/project/${proj.id}`}
            className="flex-1 text-center px-4 py-2.5 text-sm border border-gray-300 rounded-lg hover:bg-gray-200 transition duration-300"
          >
            Details →
          </Link>

        </div>
      </div>
    </motion.div>
  );
}
