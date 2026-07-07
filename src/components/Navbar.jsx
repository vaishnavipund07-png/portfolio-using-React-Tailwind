export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-gray-900/90 backdrop-blur-md shadow-md z-50">
      <div className="flex justify-between items-center px-6 py-4 max-w-6xl mx-auto">

        
        <h1 className="text-xl font-bold text-blue-400">
          MyPortfolio
        </h1>

        
        <ul className="flex gap-6 text-gray-300 font-medium">
          <li>
            <a href="#home" className="hover:text-white transition">
              Home
            </a>
          </li>

          <li>
            <a href="#about" className="hover:text-white transition">
              About
            </a>
          </li>

           <li>
            <a href="#skills" className="hover:text-white transition">
              Skills
            </a>
          </li>


          <li>
            <a href="#projects" className="hover:text-white transition">
              Projects
            </a>
          </li>

          <li>
            <a href="#contact" className="hover:text-white transition">
              Contact
            </a>
          </li>
        </ul>

      </div>
    </nav>
  );
}