import { Briefcase, Users, Handshake, Clock, Crown, MessageSquare, Brain, HeartHandshake } from "lucide-react";


const SKILLS = [
  { name: 'Project Management', icon: Briefcase },
  { name: 'Public Relations', icon: Handshake },
  { name: 'Teamwork', icon: Users },
  { name: 'Time Management', icon: Clock },
  { name: 'Leadership', icon: Crown },
  { name: 'Communication', icon: MessageSquare },
  { name: 'Critical Thinking', icon: Brain },
  { name: 'Volunteer & Community', icon: HeartHandshake },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-900/40">
      <div className="container mx-auto px-4">
        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-center">
          Skills
        </h2>
        <p className="text-center text-gray-600 dark:text-gray-300 mt-2 max-w-xl mx-auto">
          A snapshot of the core strengths and qualities I bring to teamwork, leadership, and community service.
        </p>

        {/* Grid */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {SKILLS.map((s) => (
            <div 
              key={s.name} 
              className="group rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 text-center shadow hover:shadow-lg transition transform hover:-translate-y-2"
            >
              {/* Icon */}
              <div className="flex justify-center mb-4">
                <s.icon className="w-10 h-10 text-blue-600 group-hover:scale-110 transition" />
              </div>
              {/* Name */}
              <p className="font-semibold text-gray-800 dark:text-gray-200 group-hover:text-blue-600">
                {s.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
