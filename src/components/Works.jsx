export default function Works() {
  const projects = [
    {
      title: "Aura Unscripted",
      category: "Brand Advertisement",
      description:
        "Creative campaign introducing the identity and vision of Aura Unscripted."
    },
    {
      title: "SAHAYA",
      category: "Social Impact Project",
      description:
        "Awareness-driven storytelling campaign focused on accessibility and support."
    },
    {
      title: "Yum Yum Candies",
      category: "Product Advertisement",
      description:
        "A colorful and engaging promotional advertisement designed for product marketing."
    },
    {
      title: "Beti Bachao Beti Padhao",
      category: "Awareness Campaign",
      description:
        "A social awareness campaign emphasizing education and empowerment."
    }
  ];

  return (
    <section id="works" className="py-24">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center mb-14">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          {projects.map((project, index) => (
            <div
              key={index}
              className="group p-8 rounded-3xl border border-purple-900/30 bg-purple-950/20 hover:border-purple-500 hover:scale-105 transition duration-300"
            >
              <p className="text-purple-400">
                {project.category}
              </p>

              <h3 className="text-3xl font-bold mt-3">
                {project.title}
              </h3>

              <p className="text-gray-400 mt-4 leading-7">
                {project.description}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}