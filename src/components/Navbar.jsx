const Navbar = () => {
  return (
    <nav className="bg-slate-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-3xl font-bold text-blue-500">
          EK Solutions
        </h1>

        <ul className="hidden md:flex gap-8 font-medium">
          <li><a href="#home" className="hover:text-blue-500">Accueil</a></li>
          <li><a href="#about" className="hover:text-blue-500">À propos</a></li>
          <li><a href="#services" className="hover:text-blue-500">Services</a></li>
          <li><a href="#projects" className="hover:text-blue-500">Projets</a></li>
          <li><a href="#contact" className="hover:text-blue-500">Contact</a></li>
        </ul>

      </div>
    </nav>
  )
}

export default Navbar