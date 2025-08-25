import { useState } from "react";
import pic5 from "../Image/pic5.jpg"; 
import pic6 from "../Image/pic6.jpg"; 
import pic7 from "../Image/pic7.jpg"; 
import pic8 from "../Image/pic8.jpg"; 
import pic9 from "../Image/pic9.jpg"; 
import pic10 from "../Image/pic10.jpg"; 

const CERTIFICATES = [
  {
    title: "certificate of completion",
    desc: "Mastering International climate negotiation: all unit to know.",
    src: pic5
  },
  {
    title: "CERTIFICATE OF APPRECIATION",
    desc: "Post flood rehabilitation project As-Sunnah Foundation.",
    src: pic6
  },
  {
    title: "Dhaka mairathan 2024",
    desc: "I'm completed Half Marathon in the BANGABANDHU SHEIKH MUJIB DHAKA MARATHON 2024",
    src: pic7
  },
  {
    title: "NDC 3.0 certificate",
    desc: "Nationally Determined Contribution 3.0",
    src: pic8
  },
  {
    title: "RC First Aid Training",
    desc: "Basic & First Aid Training  at Dhaka City Red Crescent Unit,Dhaka",
    src: pic9
  },
  {
    title: "Career on volunteering workshop",
    desc: "Unlocking Leadership and  Worldwide Opportunitiesh",
    src: pic10
  }
];

export default function Certifications() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="certifications" className="py-20 bg-gray-50 dark:bg-gray-900/40">
      <div className="container">
        <h2 className="text-3xl md:text-4xl font-bold text-center">Certifications</h2>
        <p className="text-center text-gray-600 dark:text-gray-300 mt-2">
          Here is some of my certifications and achievements.
        </p>

        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATES.map((cert) => (
            <article
              key={cert.title}
              className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-soft flex flex-col cursor-pointer hover:scale-105 transition-transform"
              onClick={() => setSelected(cert.src)}
            >
              {/* Certificate Image */}
              <div className="aspect-video rounded-xl overflow-hidden mb-4">
                <img
                  src={cert.src}
                  alt={cert.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Certificate Info */}
              <h3 className="text-xl font-bold">{cert.title}</h3>
              <p className="mt-2 text-gray-600 dark:text-gray-300 flex-1">{cert.desc}</p>
            </article>
          ))}
        </div>
      </div>

      {/* Modal for enlarged view */}
      {selected && (
        <div
          className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
          onClick={() => setSelected(null)}
        >
          <div className="relative max-w-3xl max-h-[80vh]">
            <img
              src={selected}
              alt="Enlarged Certificate"
              className="w-full h-full object-contain rounded-xl"
            />
            <button
              className="absolute top-2 right-2 text-white text-2xl font-bold"
              onClick={() => setSelected(null)}
            >
              &times;
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
