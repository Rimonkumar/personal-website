// src/components/Projects.jsx
import { useNavigate } from "react-router-dom";
import { pic11, ecommerce1, ecommerce2, blog1 } from "./ProjectImages";

const PROJECTS = [
  {
    id: 1,
    title: "Portfolio Website",
    desc: "Personal portfolio built with React, Vite and Tailwind.",
    images: [pic11],
  },
  {
    id: 2,
    title: "E-commerce App",
    desc: "Feature-rich demo with cart & checkout flows.",
    images: [ecommerce1],
  },
  {
    id: 3,
    title: "Blog Engine",
    desc: "Markdown-powered blog with tags and search.",
    images: [blog1],
  },
];

export default function Projects() {
  const navigate = useNavigate();

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-gray-950">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center">Projects</h2>
        <p className="text-center text-gray-600 dark:text-gray-300 mt-2">
          Some of my recent work
        </p>

        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((p) => (
            <article
              key={p.id}
              className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-soft flex flex-col"
            >
              {/* Image */}
              <img
                src={p.images[0]}
                alt={p.title}
                className="rounded-xl mb-4 w-full h-48 object-cover"
              />

              {/* Title */}
              <h3 className="text-xl font-bold">{p.title}</h3>

              {/* Description */}
              <p className="mt-2 text-gray-600 dark:text-gray-300 flex-1">
                {p.desc}
              </p>

              {/* Button */}
              <div className="mt-4">
                <button
                  onClick={() => navigate(`/projects/${p.id}`)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
                >
                  View More
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
