import pic3 from "../Image/pic3.jpg";

export default function About() {
  return (
    <section
      id="about"
      className="py-20 bg-gradient-to-br from-green-200 via-teal-200 to-blue-300 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900"
    >
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Profile Image */}
        <div className="flex justify-center">
          <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-3xl shadow-2xl overflow-hidden bg-gradient-to-tr from-green-300 via-teal-400 to-blue-400 dark:from-gray-700 dark:via-gray-600 dark:to-gray-500 hover:scale-105 transform transition duration-300">
            <img
              src={pic3}
              alt="My Profile"
              className="w-full h-full object-cover rounded-3xl"
            />
          </div>
        </div>

        {/* About Content */}
        <div className="text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-green-500 via-teal-500 to-blue-500 bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="mt-4 text-gray-700 dark:text-gray-300 leading-relaxed">
            I am <span className="font-semibold">Md Saifullah Monir</span>, a youth advocate,
            volunteer, and lifelong learner from Bangladesh. I am passionate
            about community service, youth empowerment, and leadership
            development. Through my work and studies in Political Science, I
            strive to create positive, sustainable change and connect with
            like-minded collaborators worldwide.
          </p>

          {/* Details */}
          <div className="mt-6 grid gap-3 text-sm sm:text-base">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-green-600 dark:text-teal-400">
                📍 Location:
              </span>{" "}
              Dhaka, Bangladesh
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-green-600 dark:text-teal-400">
                📧 Email:
              </span>{" "}
              saifullahinfro@gmail.com
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-green-600 dark:text-teal-400">
                📞 Phone:
              </span>{" "}
              01888744942
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
