export default function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center text-center px-4">
      <h1 className="text-4xl md:text-6xl font-bold">
        Hi, I'm <span className="text-blue-400">Vaishnavi</span>
      </h1>

      <p className="mt-4 text-black-400 max-w-xl">
        I am a Frontend Developer who builds modern and responsive web apps using React & Tailwind CSS.
      </p>

      <button className="mt-6 px-6 py-2 bg-blue-500 hover:bg-blue-600 rounded-full">
        View My Work
      </button>
    </section>
  );
}