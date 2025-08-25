import pic3 from "../Image/pic3.jpg";

export default function About() {
  return (
    <section id="about" className="py-20">
      <div className="container grid md:grid-cols-2 gap-10 items-center">
        <div className="aspect-square rounded-3xl bg-gradient-to-tr from-blue-200 to-purple-200 dark:from-gray-800 dark:to-gray-800 shadow-soft">
          <div className="aspect-square rounded-3xl overflow-hidden shadow-soft">
            <img
              src={pic3}
              alt="My Profile"
              className="w-full h-full object-cover"
            />

          </div>

        </div>
        <div>
          <h2 className="text-3xl md:text-4xl font-bold">About Me</h2>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            I am Md Saifullah Monir, a youth advocate, volunteer, and lifelong learner from Bangladesh. I am passionate about community service, youth empowerment, and leadership development. Through my work and studies in Political Science, I strive to create positive, sustainable change and connect with like-minded collaborators worldwide.
          </p>
          <div className="mt-6 grid grid-cols-1 gap-3 text-sm">
            <div><span className="font-semibold">Location:</span> Dhaka, Bangladesh</div>
            <div><span className="font-semibold">Email:</span> saifullahinfro@gmail.com</div>
            <div><span className="font-semibold">phone:</span> 01888744942</div>
          </div>
        </div>
      </div>
    </section>
  )
}
