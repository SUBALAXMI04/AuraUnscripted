export default function Stats() {
  const stats = [
    {
      number: "5+",
      title: "Creative Team Members",
    },
    {
      number: "4+",
      title: "Advertisement Campaigns",
    },
    {
      number: "50+",
      title: "Short Form Edits",
    },
    {
      number: "2+",
      title: "Original Story Universe",
    },
  ];

  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-8">

        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-purple-950/20 border border-purple-900/30 rounded-2xl p-8 text-center"
          >
            <h2 className="text-4xl font-bold text-purple-400">
              {item.number}
            </h2>

            <p className="text-gray-400 mt-2">
              {item.title}
            </p>
          </div>
        ))}

      </div>
    </section>
  );
}