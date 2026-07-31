function Navbar() {
  return (
    <nav className="bg-gray-900 text-white px-12 py-5 flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-extrabold tracking-wide">
          Ericson's Portfolio
        </h1>
      </div>

      <ul className="flex items-center gap-8 text-base font-medium">
        <li>
          <a href="#home" className="hover:text-green-400 transition">
            Home
          </a>
        </li>

        <li>
          <a href="#projects" className="hover:text-green-400 transition">
            Projects
          </a>
        </li>

      </ul>
    </nav>
  );
}

export default Navbar;