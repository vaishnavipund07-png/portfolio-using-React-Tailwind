export default function Footer() {
  return (
    <footer className="bg-gray-950 border-t border-gray-800 py-6 text-center">
      
      <h2 className="text-lg font-semibold text-blue-400">
        MyPortfolio
      </h2>

      <p className="text-gray-400 mt-2 text-sm">
        © {new Date().getFullYear()} All Rights Reserved.
      </p>

      <div className="flex justify-center gap-6 mt-4 text-gray-400">
        <a href="#home" className="hover:text-white transition">
          Home
        </a>

        <a href="#projects" className="hover:text-white transition">
          Projects
        </a>

        <a href="#contact" className="hover:text-white transition">
          Contact
        </a>
      </div>

    </footer>
  );
}