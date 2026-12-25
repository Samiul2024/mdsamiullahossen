
import MainLayout from "../layout/MainLayout";
import About from "../sections/About";
import Skills from "../sections/Skills";
import Resume from "../sections/Resume";
import Contact from "../sections/Contact";

import { Link } from "react-router-dom";
import { projects } from "../data/projectsData";
import FeaturedProjectCard from "../components/FeaturedProjectCard";

export default function HomePage() {
    // Select projects by ID in the exact order
    const featuredIds = [1, 2, 3];

    const featuredProjects = featuredIds
        .map((id) => projects.find((proj) => proj.id === id))
        .filter(Boolean);

    return (
        <MainLayout>
            <main>

                {/* ================= HERO ================= */}
                <header className="bg-gray-100 px-6 py-12 text-center">
                    <h1 className="text-3xl md:text-4xl font-bold">
                        Md Samiulla Hossen - MERN Stack Developer
                    </h1>

                    <p className="mt-4 text-gray-700 max-w-2xl mx-auto">
                        MERN Stack Developer from Bangladesh specializing in React.js,
                        Node.js, Express.js, and MongoDB. I build scalable,
                        SEO-optimized, and production-ready web applications.
                    </p>

                    {/* CTA */}
                    <div className="flex justify-center gap-4 mt-6 flex-wrap">
                        <Link
                            to="/projects"
                            className="px-6 py-2 bg-blue-600 text-white rounded-lg shadow hover:scale-105 hover:bg-blue-700 transition-all duration-300"
                        >
                            View Projects
                        </Link>

                        <a
                            href="#contact"
                            className="px-6 py-2 border border-green-600 text-green-600 rounded-lg hover:bg-green-600 hover:text-white hover:scale-105 transition-all duration-300"
                        >
                            Contact Me
                        </a>
                    </div>
                </header>

                {/* ================= ABOUT ================= */}
                <section id="about" className="scroll-mt-20">
                    <About />
                </section>

                {/* ================= FEATURED PROJECTS ================= */}
                <section className="p-6 bg-white">
                    <h2 className="text-2xl font-bold text-center mb-8">
                        🚀 Featured Projects
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {featuredProjects.map((proj) => (
                            <FeaturedProjectCard
                                key={proj.id}
                                proj={proj}
                            />
                        ))}
                    </div>

                    {/* VIEW ALL */}
                    <div className="text-center mt-8">
                        <Link
                            to="/projects"
                            className="inline-block px-6 py-2 bg-black text-white rounded-lg hover:bg-gray-800 hover:scale-105 transition"
                        >
                            View All Projects →
                        </Link>
                    </div>
                </section>

                {/* ================= SKILLS ================= */}
                <section id="skills" className="scroll-mt-20">
                    <Skills />
                </section>

                {/* ================= RESUME ================= */}
                <section id="resume" className="scroll-mt-20">
                    <Resume />
                </section>

                {/* ================= CONTACT ================= */}
                <section id="contact" className="scroll-mt-20">
                    <Contact />
                </section>

            </main>
        </MainLayout>
    );
}
