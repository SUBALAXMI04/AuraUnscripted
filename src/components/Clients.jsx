export default function Clients() {
  const clients = [
    "Startups",
    "Creators",
    "Influencers",
    "NGOs",
    "Personal Brands",
    "Small Businesses",
  ];

  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center mb-14">
          Who We Work With
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          {clients.map((client, index) => (
            <div
              key={index}
              className="text-center p-8 rounded-2xl border border-purple-900/30 bg-purple-950/20 hover:border-purple-500 transition"
            >
              <h3 className="text-xl font-semibold">
                {client}
              </h3>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}