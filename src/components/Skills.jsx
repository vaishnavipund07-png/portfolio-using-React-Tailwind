export default function Skills() {
  return (
    <section id="skills" className="py-20 px-6 bg-gray-950 text-center">
      
      <h2 className="text-3xl font-bold text-blue-400">
        My Skills
      </h2>

      <p className="text-gray-400 mt-3">
        Technologies I work with
      </p>

      <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">

        <div className="bg-pink-500 p-4 rounded-xl hover:scale-105 transition">
          HTML
        </div>

        <div className="bg-pink-500 p-4 rounded-xl hover:scale-105 transition">
          CSS
        </div>

        <div className="bg-pink-500 p-4 rounded-xl hover:scale-105 transition">
          JavaScript
        </div>

        <div className="bg-pink-500 p-4 rounded-xl hover:scale-105 transition">
          React
        </div>

        <div className="bg-pink-500 p-4 rounded-xl hover:scale-105 transition">
          Tailwind CSS
        </div>

        <div className="bg-pink-500 p-4 rounded-xl hover:scale-105 transition">
          Git & GitHub
        </div>
           <div className="bg-pink-500 p-4 rounded-xl hover:scale-105 transition">
          C++
        </div>

        <div className="bg-pink-500 p-4 rounded-xl hover:scale-105 transition">
          Responsive Design
        </div>

      </div>

    </section>
  );
}