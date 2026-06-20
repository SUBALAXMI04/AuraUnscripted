import founder from "../assets/founder.jpeg";
import cofounder from "../assets/cofounder.jpeg";

export default function Team() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">
            Meet The Team
          </h2>

          <p className="text-gray-400 mt-4">
            The creative minds behind Aura Unscripted.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Founder Card */}

          <div className="bg-purple-950/20 border border-purple-900/30 rounded-3xl p-8 hover:border-purple-500 transition">

            <div className="flex items-center gap-6">

              <img
                src={founder}
                alt="Founder"
                className="w-28 h-28 rounded-full object-cover border-4 border-purple-500"
              />

              <div>
                <h3 className="text-2xl font-bold">
                  Subalaxmi N B
                </h3>

                <p className="text-purple-400 mt-1">
                  Founder, Aura Unscripted
                </p>
              </div>

            </div>

            <p className="text-gray-400 mt-8 leading-8">
              Subalaxmi founded Aura Unscripted with a vision of
              transforming ideas into compelling visual experiences.
              With a strong passion for storytelling, content creation,
              and creative strategy, she leads the team in crafting
              impactful narratives that connect brands with their
              audiences through meaningful and memorable content.
            </p>

          </div>

          {/* Co Founder Card */}

          <div className="bg-purple-950/20 border border-purple-900/30 rounded-3xl p-8 hover:border-purple-500 transition">

            <div className="flex items-center gap-6">

              <img
                src={cofounder}
                alt="Co Founder"
                className="w-28 h-28 rounded-full object-cover border-4 border-purple-500"
              />

              <div>
                <h3 className="text-2xl font-bold">
                  Sivasri M
                </h3>

                <p className="text-purple-400 mt-1">
                  Co-Founder, Aura Unscripted
                </p>
              </div>

            </div>

            <p className="text-gray-400 mt-8 leading-8">
              Sivasri plays a key role in shaping the creative direction
              of Aura Unscripted. With a focus on innovation, execution,
              and collaborative storytelling, she contributes to
              developing engaging content and ensuring every project
              reflects the team's commitment to creativity and quality.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}