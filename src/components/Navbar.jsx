import logo from "../assets/logo.png";
export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-black/30 border-b border-purple-900/30">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

        <img
          src={logo}
          alt="Aura Unscripted"
          className="h-12 object-contain"
        />

        <div className="hidden md:flex gap-8 text-sm">
          <a href="#about" className="hover:text-purple-400">About</a>
          <a href="#services" className="hover:text-purple-400">Services</a>
          <a href="#works" className="hover:text-purple-400">Works</a>
          <a href="#stories" className="hover:text-purple-400">Stories</a>
          <a href="#contact" className="hover:text-purple-400">Contact</a>
        </div>

        <button className="bg-purple-600 hover:bg-purple-700 px-5 py-2 rounded-xl transition">
          Let's Create
        </button>

      </div>
    </nav>
  )
}