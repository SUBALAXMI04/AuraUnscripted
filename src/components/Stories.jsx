import storyCover from "../assets/YaarKolayali.png";

export default function Stories() {
  const storyCards = [
    {
      title: "Mystery",
      description:
        "Every clue matters. Every conversation hides a secret.",
    },
    {
      title: "Suspense",
      description:
        "Unexpected twists keep the audience guessing.",
    },
    {
      title: "Story Universe",
      description:
        "A narrative designed to unfold through engaging episodes.",
    },
  ];

  return (
    <section id="stories" className="py-24">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center mb-4">
          Original Stories
        </h2>

        <p className="text-center text-gray-400 mb-14">
          Stories created and developed by Aura Unscripted.
        </p>

        <div className="grid lg:grid-cols-2 gap-10 items-center">

          <div>
            <img
              src={storyCover}
              alt="Yaar Kolayali"
              className="rounded-3xl border border-purple-900/30 shadow-2xl"
            />
          </div>

          <div>

            <p className="text-purple-400 uppercase tracking-wider">
              Featured Story
            </p>

            <h3 className="text-5xl font-bold mt-3">
              Yaar Kolayali?
            </h3>

            <p className="text-gray-400 mt-6 leading-8">
              A suspense-driven mystery story developed by Aura
              Unscripted. Every character carries secrets and every
              decision changes the course of the story.
            </p>

            <div className="grid md:grid-cols-3 gap-4 mt-10">

              {storyCards.map((card, index) => (
                <div
                  key={index}
                  className="p-5 rounded-2xl bg-purple-950/20 border border-purple-900/30 hover:border-purple-500 transition"
                >
                  <h4 className="font-bold text-purple-400">
                    {card.title}
                  </h4>

                  <p className="text-sm text-gray-400 mt-2">
                    {card.description}
                  </p>
                </div>
              ))}

            </div>

            <div className="flex gap-4 mt-8">

              <button className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-xl">
                Explore Story
              </button>

              <button className="border border-purple-500 px-6 py-3 rounded-xl">
                Coming Soon
              </button>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}