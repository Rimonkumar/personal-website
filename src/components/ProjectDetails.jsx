// src/components/ProjectDetails.jsx
import { useParams, useNavigate } from "react-router-dom";
import { pic11,  ecommerce1, ecommerce2, blog1 } from "./ProjectImages";

const PROJECTS = [
  {
    id: 1,
    title: 'Portfolio Website',
    desc: 'Personal portfolio built with React, Vite and Tailwind.',
    tech: ['React', 'Vite', 'Tailwind'],
    live: 'https://username.github.io/portfolio',
    github: 'https://github.com/username/portfolio',
    images: [pic11, pic11]
  },
  {
    id: 2,
    title: 'E-commerce App',
    desc: 'Feature-rich demo with cart & checkout flows.',
    tech: ['React', 'Redux', 'Node.js'],
    live: 'https://username.github.io/ecommerce',
    github: 'https://github.com/username/ecommerce',
    images: [ecommerce1, ecommerce2]
  },
  {
    id: 3,
    title: 'Blog Engine',
    desc: 'Markdown-powered blog with tags and search.',
    tech: ['React', 'Markdown', 'Tailwind'],
    live: 'https://username.github.io/blog',
    github: 'https://github.com/username/blog',
    images: [blog1]
  }
];

export default function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = PROJECTS.find(p => p.id === parseInt(id));

  if (!project) return <p className="text-center py-20">Project not found.</p>;

  return (
    <div className="container mx-auto py-20">
      <button
        className="mb-6 px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <h2 className="text-3xl font-bold mb-4">{project.title}</h2>
      <p className="text-gray-600 dark:text-gray-300 mb-4">{project.desc}</p>

      <div className="flex flex-wrap gap-2 mb-6">
        {project.tech.map(t => (
          <span key={t} className="px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">{t}</span>
        ))}
      </div>

      <div className="flex gap-4 mb-6">
        <a href={project.live} target="_blank" rel="noreferrer" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Live Demo</a>
        <a href={project.github} target="_blank" rel="noreferrer" className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-900">GitHub</a>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {project.images.map((img, i) => (
          <img key={i} src={img} alt={`${project.title} ${i}`} className="rounded-xl w-full" />
        ))}
      </div>
    </div>
  );
}
