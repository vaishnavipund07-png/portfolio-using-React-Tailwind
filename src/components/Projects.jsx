export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6 bg-gray-950 text-center">
      <h2 className="text-3xl font-bold text-blue-400">My Projects</h2>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        
        {/* Project Card 1 */}
        <div className="bg-purple-900 p-6 rounded-xl hover:scale-105 transition">
          <h3 className="text-xl font-semibold">Portfolio Website</h3>
          <p className="text-gray-400 mt-2">
            Personal portfolio built using React and Tailwind CSS.
          </p>
        </div>

        {/* Project Card 2 */}
        <div className="bg-purple-900 p-6 rounded-xl hover:scale-105 transition">
          <h3 className="text-xl font-semibold">To-Do App</h3>
          <p className="text-gray-400 mt-2">
            Simple task manager app using React state management.
          </p>
        </div>

        {/* Project Card 3 */}
        <div className="bg-purple-900 p-6 rounded-xl hover:scale-105 transition">
          <h3 className="text-xl font-semibold">Weather App</h3>
          <p className="text-gray-400 mt-2">
            Weather forecast app using API integration.
          </p>
        </div>

      </div>
    </section>
  );
}