import { useEffect, useState } from 'react';
import { FaMoon, FaSun } from 'react-icons/fa';

export default function Navbar() {
  const [dark, setDark] = useState(
    localStorage.getItem('theme') === 'dark' ||
    window.matchMedia('(prefers-color-scheme: dark)').matches
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  return (
    <nav className="sticky top-0 z-50 backdrop-blur bg-white/70 dark:bg-gray-950/70 border-b border-gray-200/60 dark:border-gray-800">
      <div className="container flex items-center justify-between h-16">
        <a href="#" className="font-extrabold text-xl">MyPortfolio</a>
        <div className="hidden md:flex gap-6">
          <a href="#about" className="hover:text-blue-600">About</a>
          <a href="#skills" className="hover:text-blue-600">Skills</a>
          <a href="#projects" className="hover:text-blue-600">Projects</a>
          <a href="#contact" className="hover:text-blue-600">Contact</a>
          <a href="#certifications" className="hover:text-blue-600">Certifications</a>



        </div>
        <button
          aria-label="Toggle Theme"
          onClick={() => setDark(v => !v)}
          className="p-2 rounded-xl border border-gray-200 dark:border-gray-800 shadow-soft hover:scale-105 transition"
        >
          {dark ? <FaSun /> : <FaMoon />}
        </button>
      </div>
    </nav>
  )
}
