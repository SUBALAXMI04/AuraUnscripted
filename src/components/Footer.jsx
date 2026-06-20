export default function Footer() {
  return (
    <footer className="border-t border-purple-900/30 py-12">

      <div className="max-w-7xl mx-auto px-6">

        <div className="flex flex-col md:flex-row justify-between items-center">

          <div>
            <h2 className="text-2xl font-bold text-purple-400">
              Aura Unscripted
            </h2>

            <p className="text-gray-400 mt-2">
              Creative Ideas. Powerful Visuals. Unforgettable Stories.
            </p>
          </div>

          <div className="flex gap-6 mt-6 md:mt-0">

            <a href="https://instagram.com/auraunscripted698">
              Instagram
            </a>

            <a href="https://www.youtube.com/@AuraUnscripted">
              YouTube
            </a>

            <a href="https://www.linkedin.com/in/aura-unscripted-undefined-9b5b16417">
              LinkedIn
            </a>

          </div>

        </div>

        <p className="text-center text-gray-500 mt-10">
          © 2026 Aura Unscripted. All Rights Reserved.
        </p>

      </div>

    </footer>
  );
}