const navItems = [
    { name: "Home", href: "#home" },
    { name: "Projects", href: "#projects" },
];

function Navbar() {
    return (
        <nav className="sticky top-0 z-50 bg-gray-900 text-white border-b border-gray-800">
            <div className="max-w-6xl mx-auto px-6 md:px-10 py-4 flex items-center justify-between">

                {/* Logo */}
                <a
                    href="#home"
                    className="text-xl font-bold tracking-wide hover:text-green-400 transition-colors"
                >
                    Ericson's{" "}
                    <span className="text-green-400">
                        Portfolio
                    </span>
                </a>

                {/* Navigation */}
                <ul className="flex items-center gap-6 md:gap-8 text-sm md:text-base font-medium">
                    {navItems.map((item, index) => (
                        <li key={item.href}>
                            <a
                                href={item.href}
                                className={`transition-colors duration-300 ${
                                    index === 0
                                        ? "text-green-400"
                                        : "text-gray-300 hover:text-green-400"
                                }`}
                            >
                                {item.name}
                            </a>
                        </li>
                    ))}
                </ul>
                
            </div>
        </nav>
    );
}

export default Navbar;